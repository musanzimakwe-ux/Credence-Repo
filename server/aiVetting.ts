import { invokeLLM } from "./_core/llm";

/**
 * AI Vetting Pipeline for Credence Courses
 * 
 * 5-Stage Pipeline:
 * 1. Plagiarism Detection
 * 2. Quality Assessment
 * 3. Fidelity Verification
 * 4. Novelty Scoring
 * 5. Compliance Check
 */

export interface VettingReport {
  overallScore: number; // 0-100
  plagiarismScore: number; // 0-100 (0 = no plagiarism)
  qualityScore: number; // 0-100
  fidelityScore: number; // 0-100
  noveltyScore: number; // 0-100
  decision: "pass" | "conditional_pass" | "fail";
  issues: VettingIssue[];
  recommendations: string[];
  vettingTimestamp: Date;
}

export interface VettingIssue {
  stage: "plagiarism" | "quality" | "fidelity" | "novelty" | "compliance";
  severity: "critical" | "major" | "minor";
  title: string;
  description: string;
  recommendation: string;
}

/**
 * Stage 1: Plagiarism Detection
 * Checks course content against existing sources
 */
export async function plagiarismDetection(courseContent: {
  title: string;
  description: string;
  modules: string[];
  practicalActions: string[];
}): Promise<{
  plagiarismScore: number;
  issues: VettingIssue[];
}> {
  // In production, this would integrate with services like:
  // - Turnitin API
  // - Copyscape
  // - Custom ML model trained on course databases
  
  const plagiarismPrompt = `Analyze the following course content for potential plagiarism and similarity to existing educational materials.
  
Course Title: ${courseContent.title}
Description: ${courseContent.description}
Modules: ${courseContent.modules.join("; ")}
Practical Actions: ${courseContent.practicalActions.join("; ")}

Provide a plagiarism score (0-100, where 0 = no plagiarism, 100 = complete plagiarism) and identify any suspicious sections.
Return JSON with: { score: number, suspiciousSections: string[], issues: { title: string, description: string }[] }`;

  try {
    const response = await invokeLLM({
      messages: [
        {
          role: "system",
          content: "You are an expert in detecting plagiarism and content similarity in educational materials. Analyze content objectively and provide accurate similarity scores.",
        },
        {
          role: "user",
          content: plagiarismPrompt,
        },
      ],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "plagiarism_analysis",
          strict: true,
          schema: {
            type: "object",
            properties: {
              score: { type: "number", description: "Plagiarism score 0-100" },
              suspiciousSections: {
                type: "array",
                items: { type: "string" },
                description: "Sections with potential plagiarism",
              },
              issues: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    title: { type: "string" },
                    description: { type: "string" },
                  },
                  required: ["title", "description"],
                },
              },
            },
            required: ["score", "suspiciousSections", "issues"],
            additionalProperties: false,
          },
        },
      },
    });

    const content = response.choices[0]?.message.content;
    if (!content) throw new Error("No response from LLM");

    const contentStr = typeof content === "string" ? content : JSON.stringify(content);
    const result = JSON.parse(contentStr);
    const issues: VettingIssue[] = result.issues.map((issue: any) => ({
      stage: "plagiarism" as const,
      severity: result.score > 30 ? "critical" : "minor",
      title: issue.title,
      description: issue.description,
      recommendation: "Review and properly attribute sources or rewrite content",
    }));

    return {
      plagiarismScore: result.score,
      issues,
    };
  } catch (error) {
    console.error("Plagiarism detection error:", error);
    return {
      plagiarismScore: 0,
      issues: [],
    };
  }
}

/**
 * Stage 2: Quality Assessment
 * Evaluates content quality, pedagogy, clarity, engagement, assessment rigor
 */
export async function qualityAssessment(courseContent: {
  title: string;
  description: string;
  learningOutcomes: string[];
  modules: string[];
  assessments: string[];
}): Promise<{
  qualityScore: number;
  dimensionScores: Record<string, number>;
  issues: VettingIssue[];
}> {
  const qualityPrompt = `Assess the quality of the following course on multiple dimensions:

Course Title: ${courseContent.title}
Description: ${courseContent.description}
Learning Outcomes: ${courseContent.learningOutcomes.join("; ")}
Modules: ${courseContent.modules.join("; ")}
Assessments: ${courseContent.assessments.join("; ")}

Score each dimension 1-5:
1. Content Accuracy - Is information correct and up-to-date?
2. Pedagogical Design - Is course well-structured and sequenced?
3. Clarity & Communication - Is content clearly explained?
4. Engagement & Interactivity - Does course engage learners?
5. Assessment Rigor - Are assessments rigorous and valid?
6. Practical Application - Are real-world actions verifiable?

Return JSON with: { scores: { contentAccuracy: number, pedagogicalDesign: number, ... }, issues: { title: string, description: string, dimension: string }[] }`;

  try {
    const response = await invokeLLM({
      messages: [
        {
          role: "system",
          content: "You are an expert educational quality assessor. Evaluate courses on pedagogical excellence, content clarity, and learning effectiveness.",
        },
        {
          role: "user",
          content: qualityPrompt,
        },
      ],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "quality_assessment",
          strict: true,
          schema: {
            type: "object",
            properties: {
              scores: {
                type: "object",
                properties: {
                  contentAccuracy: { type: "number" },
                  pedagogicalDesign: { type: "number" },
                  clarityAndCommunication: { type: "number" },
                  engagementAndInteractivity: { type: "number" },
                  assessmentRigor: { type: "number" },
                  practicalApplication: { type: "number" },
                },
                required: [
                  "contentAccuracy",
                  "pedagogicalDesign",
                  "clarityAndCommunication",
                  "engagementAndInteractivity",
                  "assessmentRigor",
                  "practicalApplication",
                ],
              },
              issues: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    title: { type: "string" },
                    description: { type: "string" },
                    dimension: { type: "string" },
                  },
                  required: ["title", "description", "dimension"],
                },
              },
            },
            required: ["scores", "issues"],
            additionalProperties: false,
          },
        },
      },
    });

    const content = response.choices[0]?.message.content;
    if (!content) throw new Error("No response from LLM");

    const contentStr = typeof content === "string" ? content : JSON.stringify(content);
    const result = JSON.parse(contentStr);
    const scores = result.scores;
    const averageScore = (Object.values(scores) as number[]).reduce((a: number, b: number) => a + b, 0) / 6 * 20; // Convert to 0-100

    const issues: VettingIssue[] = result.issues.map((issue: any) => ({
      stage: "quality" as const,
      severity: scores[issue.dimension] < 2 ? "critical" : "minor",
      title: issue.title,
      description: issue.description,
      recommendation: `Improve ${issue.dimension} to meet quality standards`,
    }));

    return {
      qualityScore: Math.min(100, averageScore),
      dimensionScores: scores,
      issues,
    };
  } catch (error) {
    console.error("Quality assessment error:", error);
    return {
      qualityScore: 0,
      dimensionScores: {},
      issues: [],
    };
  }
}

/**
 * Stage 3: Fidelity Verification
 * Verifies instructor credentials, content accuracy, currency, bias, accessibility
 */
export async function fidelityVerification(courseData: {
  instructorName: string;
  instructorCredentials: string;
  courseContent: string;
  publicationYear: number;
}): Promise<{
  fidelityScore: number;
  issues: VettingIssue[];
}> {
  const fidelityPrompt = `Verify the fidelity and authenticity of the following course:

Instructor: ${courseData.instructorName}
Credentials: ${courseData.instructorCredentials}
Content Summary: ${courseData.courseContent}
Publication Year: ${courseData.publicationYear}

Check:
1. Instructor Credentials - Does instructor have relevant expertise?
2. Content Accuracy - Are claims factually correct?
3. Currency - Is content up-to-date (published within last 2 years)?
4. Bias Detection - Is content free from discrimination or harmful stereotypes?
5. Accessibility - Are materials accessible to diverse learners?

Return JSON with: { score: number (0-100), checks: { credentialsValid: boolean, contentAccurate: boolean, current: boolean, noBias: boolean, accessible: boolean }, issues: { title: string, description: string, check: string }[] }`;

  try {
    const response = await invokeLLM({
      messages: [
        {
          role: "system",
          content: "You are an expert in educational fidelity verification. Assess instructor credentials, content accuracy, and course accessibility.",
        },
        {
          role: "user",
          content: fidelityPrompt,
        },
      ],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "fidelity_verification",
          strict: true,
          schema: {
            type: "object",
            properties: {
              score: { type: "number" },
              checks: {
                type: "object",
                properties: {
                  credentialsValid: { type: "boolean" },
                  contentAccurate: { type: "boolean" },
                  current: { type: "boolean" },
                  noBias: { type: "boolean" },
                  accessible: { type: "boolean" },
                },
                required: ["credentialsValid", "contentAccurate", "current", "noBias", "accessible"],
              },
              issues: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    title: { type: "string" },
                    description: { type: "string" },
                    check: { type: "string" },
                  },
                  required: ["title", "description", "check"],
                },
              },
            },
            required: ["score", "checks", "issues"],
            additionalProperties: false,
          },
        },
      },
    });

    const content = response.choices[0]?.message.content;
    if (!content) throw new Error("No response from LLM");

    const contentStr = typeof content === "string" ? content : JSON.stringify(content);
    const result = JSON.parse(contentStr);
    const issues: VettingIssue[] = result.issues.map((issue: any) => ({
      stage: "fidelity" as const,
      severity: !result.checks[issue.check] ? "critical" : "minor",
      title: issue.title,
      description: issue.description,
      recommendation: `Address ${issue.check} to ensure course fidelity`,
    }));

    return {
      fidelityScore: result.score,
      issues,
    };
  } catch (error) {
    console.error("Fidelity verification error:", error);
    return {
      fidelityScore: 0,
      issues: [],
    };
  }
}

/**
 * Stage 4: Novelty Scoring
 * Measures how original and innovative the course is
 */
export async function noveltyScoring(courseContent: {
  title: string;
  description: string;
  learningOutcomes: string[];
  pedagogy: string;
}): Promise<{
  noveltyScore: number;
  issues: VettingIssue[];
}> {
  const noveltyPrompt = `Assess the novelty and innovation level of the following course:

Title: ${courseContent.title}
Description: ${courseContent.description}
Learning Outcomes: ${courseContent.learningOutcomes.join("; ")}
Pedagogical Approach: ${courseContent.pedagogy}

Score novelty 0-100:
- 90-100: Highly Novel - Covers emerging topic not widely taught; innovative pedagogy; unique perspective
- 70-89: Novel - Covers established topic with novel approach or recent developments
- 50-69: Standard - Covers established topic with standard approach
- 30-49: Derivative - Very similar to existing courses; minimal new content
- <30: Redundant - Essentially duplicates existing course

Return JSON with: { score: number, level: string, uniqueAspects: string[], issues: { title: string, description: string }[] }`;

  try {
    const response = await invokeLLM({
      messages: [
        {
          role: "system",
          content: "You are an expert in assessing educational innovation and novelty. Identify unique and emerging topics in education.",
        },
        {
          role: "user",
          content: noveltyPrompt,
        },
      ],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "novelty_scoring",
          strict: true,
          schema: {
            type: "object",
            properties: {
              score: { type: "number" },
              level: { type: "string" },
              uniqueAspects: {
                type: "array",
                items: { type: "string" },
              },
              issues: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    title: { type: "string" },
                    description: { type: "string" },
                  },
                  required: ["title", "description"],
                },
              },
            },
            required: ["score", "level", "uniqueAspects", "issues"],
            additionalProperties: false,
          },
        },
      },
    });

    const content = response.choices[0]?.message.content;
    if (!content) throw new Error("No response from LLM");

    const contentStr = typeof content === "string" ? content : JSON.stringify(content);
    const result = JSON.parse(contentStr);
    const issues: VettingIssue[] = result.issues.map((issue: any) => ({
      stage: "novelty" as const,
      severity: result.score < 40 ? "major" : "minor",
      title: issue.title,
      description: issue.description,
      recommendation: "Consider adding more innovative or emerging content",
    }));

    return {
      noveltyScore: result.score,
      issues,
    };
  } catch (error) {
    console.error("Novelty scoring error:", error);
    return {
      noveltyScore: 50,
      issues: [],
    };
  }
}

/**
 * Stage 5: Compliance Check
 * Verifies course meets Credence standards
 */
export async function complianceCheck(courseData: {
  learningOutcomes: string[];
  duration: number; // in days
  modules: number;
  practicalActions: number;
  assessments: string[];
  accessibility: string;
  dataPrivacy: string;
}): Promise<{
  compliant: boolean;
  checks: Record<string, boolean>;
  issues: VettingIssue[];
}> {
  const checks: Record<string, boolean> = {
    learningOutcomes: courseData.learningOutcomes.length >= 5,
    duration: courseData.duration >= 90 && courseData.duration <= 180, // 3-6 months
    modules: courseData.modules >= 8 && courseData.modules <= 12,
    practicalActions: courseData.practicalActions >= 3,
    assessments: courseData.assessments.length >= 3,
    accessibility: courseData.accessibility.toLowerCase().includes("captions") || courseData.accessibility.toLowerCase().includes("accessible"),
    dataPrivacy: courseData.dataPrivacy.toLowerCase().includes("gdpr") || courseData.dataPrivacy.toLowerCase().includes("privacy"),
  };

  const issues: VettingIssue[] = [];

  if (!checks.learningOutcomes) {
    issues.push({
      stage: "compliance",
      severity: "critical",
      title: "Insufficient Learning Outcomes",
      description: "Course must have at least 5 clear, measurable learning outcomes",
      recommendation: "Add more specific learning outcomes",
    });
  }

  if (!checks.duration) {
    issues.push({
      stage: "compliance",
      severity: "critical",
      title: "Invalid Duration",
      description: "Mini-degree must be 3-6 months (90-180 days)",
      recommendation: `Adjust course duration to 90-180 days (currently ${courseData.duration} days)`,
    });
  }

  if (!checks.modules) {
    issues.push({
      stage: "compliance",
      severity: "critical",
      title: "Invalid Module Count",
      description: "Course must have 8-12 modules",
      recommendation: `Adjust module count to 8-12 (currently ${courseData.modules})`,
    });
  }

  if (!checks.practicalActions) {
    issues.push({
      stage: "compliance",
      severity: "critical",
      title: "Insufficient Practical Actions",
      description: "Course must include at least 3 verifiable real-world actions",
      recommendation: "Add more practical, verifiable real-world actions",
    });
  }

  if (!checks.assessments) {
    issues.push({
      stage: "compliance",
      severity: "critical",
      title: "Insufficient Assessments",
      description: "Course must include rigorous assessments (quizzes, projects, peer review)",
      recommendation: "Add more rigorous assessments",
    });
  }

  if (!checks.accessibility) {
    issues.push({
      stage: "compliance",
      severity: "major",
      title: "Accessibility Issues",
      description: "Course must meet accessibility standards (captions, transcripts, alt text)",
      recommendation: "Add captions, transcripts, and alt text to all media",
    });
  }

  if (!checks.dataPrivacy) {
    issues.push({
      stage: "compliance",
      severity: "major",
      title: "Data Privacy Concerns",
      description: "Course must comply with GDPR, CCPA, and other privacy regulations",
      recommendation: "Ensure compliance with data privacy regulations",
    });
  }

  const compliant = Object.values(checks).every((check) => check);

  return {
    compliant,
    checks,
    issues,
  };
}

/**
 * Main Vetting Pipeline
 * Orchestrates all 5 stages and produces final report
 */
export async function runVettingPipeline(courseData: {
  title: string;
  description: string;
  instructorName: string;
  instructorCredentials: string;
  learningOutcomes: string[];
  modules: string[];
  practicalActions: string[];
  assessments: string[];
  duration: number;
  accessibility: string;
  dataPrivacy: string;
  pedagogy: string;
  publicationYear: number;
}): Promise<VettingReport> {
  console.log(`[Vetting] Starting AI vetting pipeline for course: ${courseData.title}`);

  // Stage 1: Plagiarism Detection
  console.log("[Vetting] Stage 1: Plagiarism Detection...");
  const plagiarism = await plagiarismDetection({
    title: courseData.title,
    description: courseData.description,
    modules: courseData.modules,
    practicalActions: courseData.practicalActions,
  });

  // Stage 2: Quality Assessment
  console.log("[Vetting] Stage 2: Quality Assessment...");
  const quality = await qualityAssessment({
    title: courseData.title,
    description: courseData.description,
    learningOutcomes: courseData.learningOutcomes,
    modules: courseData.modules,
    assessments: courseData.assessments,
  });

  // Stage 3: Fidelity Verification
  console.log("[Vetting] Stage 3: Fidelity Verification...");
  const fidelity = await fidelityVerification({
    instructorName: courseData.instructorName,
    instructorCredentials: courseData.instructorCredentials,
    courseContent: courseData.description,
    publicationYear: courseData.publicationYear,
  });

  // Stage 4: Novelty Scoring
  console.log("[Vetting] Stage 4: Novelty Scoring...");
  const novelty = await noveltyScoring({
    title: courseData.title,
    description: courseData.description,
    learningOutcomes: courseData.learningOutcomes,
    pedagogy: courseData.pedagogy,
  });

  // Stage 5: Compliance Check
  console.log("[Vetting] Stage 5: Compliance Check...");
  const compliance = await complianceCheck({
    learningOutcomes: courseData.learningOutcomes,
    duration: courseData.duration,
    modules: courseData.modules.length,
    practicalActions: courseData.practicalActions.length,
    assessments: courseData.assessments,
    accessibility: courseData.accessibility,
    dataPrivacy: courseData.dataPrivacy,
  });

  // Aggregate results
  const allIssues = [
    ...plagiarism.issues,
    ...quality.issues,
    ...fidelity.issues,
    ...novelty.issues,
    ...compliance.issues,
  ];

  const overallScore = (plagiarism.plagiarismScore * 0.2 + quality.qualityScore * 0.2 + fidelity.fidelityScore * 0.2 + novelty.noveltyScore * 0.2 + (compliance.compliant ? 100 : 50) * 0.2) / 100 * 100;

  // Determine decision
  let decision: "pass" | "conditional_pass" | "fail" = "pass";
  if (plagiarism.plagiarismScore > 30 || quality.qualityScore < 50 || novelty.noveltyScore < 40 || !compliance.compliant) {
    decision = "fail";
  } else if (plagiarism.plagiarismScore > 10 || quality.qualityScore < 70 || novelty.noveltyScore < 50) {
    decision = "conditional_pass";
  }

  const recommendations: string[] = [];
  if (plagiarism.plagiarismScore > 10) recommendations.push("Review and properly attribute sources");
  if (quality.qualityScore < 70) recommendations.push("Improve pedagogical design and content clarity");
  if (fidelity.fidelityScore < 70) recommendations.push("Verify instructor credentials and update outdated content");
  if (novelty.noveltyScore < 50) recommendations.push("Add more innovative or emerging content");
  if (!compliance.compliant) recommendations.push("Ensure all compliance requirements are met");

  console.log(`[Vetting] Pipeline complete. Decision: ${decision}, Score: ${overallScore.toFixed(2)}`);

  return {
    overallScore: Math.round(overallScore),
    plagiarismScore: plagiarism.plagiarismScore,
    qualityScore: quality.qualityScore,
    fidelityScore: fidelity.fidelityScore,
    noveltyScore: novelty.noveltyScore,
    decision,
    issues: allIssues,
    recommendations,
    vettingTimestamp: new Date(),
  };
}
