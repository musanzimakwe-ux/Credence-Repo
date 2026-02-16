import { Button } from "@/components/ui/button";
import { Upload, BookOpen, DollarSign, Clock, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";

export default function CourseCreateAdvanced() {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    field: "",
    duration: 3,
    price: 99,
    learningOutcomes: "",
    modules: "",
  });
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [vettingProgress, setVettingProgress] = useState<any>(null);

  const { mutate: createCourse, isPending } = trpc.course.create.useMutation({
    onSuccess: (result) => {
      setVettingProgress({
        status: "vetting",
        courseId: result.courseId,
        message: result.message,
        progress: 0,
      });
      // Simulate vetting progress
      simulateVettingProgress(result.courseId);
    },
    onError: (error) => {
      alert(`Course creation failed: ${error.message}`);
    },
  });

  const simulateVettingProgress = (courseId: number) => {
    let progress = 0;
    const stages = [
      "Plagiarism Detection",
      "Quality Assessment",
      "Fidelity Verification",
      "Novelty Scoring",
      "Compliance Check",
    ];

    const interval = setInterval(() => {
      progress += Math.random() * 25;
      if (progress >= 100) {
        progress = 100;
        setVettingProgress((prev: any) => ({
          ...prev,
          status: "completed",
          progress: 100,
          message: "AI Vetting Complete! Course submitted for accreditation review.",
        }));
        clearInterval(interval);
      } else {
        const stageIndex = Math.floor((progress / 100) * stages.length);
        setVettingProgress((prev: any) => ({
          ...prev,
          progress,
          currentStage: stages[Math.min(stageIndex, stages.length - 1)],
        }));
      }
    }, 1000);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setUploadedFiles([...uploadedFiles, ...Array.from(e.target.files)]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createCourse({
      title: formData.title,
      description: formData.description,
      field: formData.field,
      duration: formData.duration,
      level: "professional",
      price: formData.price,
      learningOutcomes: formData.learningOutcomes.split("\n").filter(l => l.trim()),
      modules: formData.modules.split("\n").filter(m => m.trim()),
      practicalActions: ["Complete hands-on projects", "Real-world case studies"],
      assessments: ["Quizzes", "Final exam", "Project submission"],
      instructorCredentials: user?.name || "Expert Instructor",
      accessibility: "Video captions, downloadable materials",
      dataPrivacy: "GDPR and FERPA compliant",
      pedagogy: "Interactive, hands-on learning",
      publicationYear: new Date().getFullYear(),
    });
  };

  if (vettingProgress) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white border-b border-gray-200 py-8">
          <div className="container">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Course Submission Status</h1>
            <p className="text-lg text-gray-600">Your course is being vetted by our AI system</p>
          </div>
        </div>

        <div className="container py-12">
          <div className="max-w-2xl mx-auto">
            {/* Vetting Progress */}
            <div className="bg-white rounded-lg border border-gray-200 p-8 mb-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">AI Vetting Pipeline</h2>
                {vettingProgress.status === "completed" ? (
                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                ) : (
                  <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
                )}
              </div>

              <div className="mb-6">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>{vettingProgress.currentStage || "Initializing..."}</span>
                  <span>{Math.round(vettingProgress.progress)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-blue-600 to-teal-500 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${vettingProgress.progress}%` }}
                  />
                </div>
              </div>

              <div className="space-y-3">
                {[
                  { name: "Plagiarism Detection", icon: "✓" },
                  { name: "Quality Assessment", icon: "✓" },
                  { name: "Fidelity Verification", icon: "◐" },
                  { name: "Novelty Scoring", icon: "○" },
                  { name: "Compliance Check", icon: "○" },
                ].map((stage, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm">
                    <span className="text-gray-400">{stage.icon}</span>
                    <span className="text-gray-600">{stage.name}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-900">
                  <strong>What's happening:</strong> {vettingProgress.message}
                </p>
              </div>
            </div>

            {vettingProgress.status === "completed" && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-green-900 mb-2">AI Vetting Complete!</h3>
                    <p className="text-sm text-green-800 mb-4">
                      Your course has passed AI vetting and is now submitted for distributed accreditation review. You'll be notified when 20+ expert reviewers have completed their assessment.
                    </p>
                    <Button className="bg-green-600 hover:bg-green-700">View Course Status</Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 py-8">
        <div className="container">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Create a Mini-Degree</h1>
          <p className="text-lg text-gray-600">Upload your course for AI vetting and accreditation review</p>
        </div>
      </div>

      <div className="container py-12">
        <div className="max-w-2xl mx-auto bg-white rounded-lg border border-gray-200 p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Course Title */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Course Title</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g., Advanced Medical Certification"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Course Description</label>
              <textarea
                required
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe your course, learning outcomes, and target audience..."
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Learning Outcomes */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Learning Outcomes (one per line)</label>
              <textarea
                value={formData.learningOutcomes}
                onChange={(e) => setFormData({ ...formData, learningOutcomes: e.target.value })}
                placeholder="Students will be able to...&#10;Understand...&#10;Apply..."
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Modules */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Course Modules (one per line)</label>
              <textarea
                value={formData.modules}
                onChange={(e) => setFormData({ ...formData, modules: e.target.value })}
                placeholder="Module 1: Introduction&#10;Module 2: Core Concepts&#10;Module 3: Advanced Topics"
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Field */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Field of Study</label>
              <select
                required
                value={formData.field}
                onChange={(e) => setFormData({ ...formData, field: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select a field...</option>
                <option value="healthcare">Healthcare</option>
                <option value="finance">Finance</option>
                <option value="cybersecurity">Cybersecurity</option>
                <option value="aerospace">Aerospace & Defense</option>
                <option value="technology">Technology</option>
              </select>
            </div>

            {/* Duration & Price */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Duration (months)</label>
                <div className="relative">
                  <Clock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="number"
                    min="3"
                    max="6"
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) })}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Price (USD)</label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="number"
                    min="15"
                    max="199"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) })}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* File Upload */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Course Content</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-500 transition-colors cursor-pointer">
                <input
                  type="file"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                  id="file-upload"
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Drag and drop your course files or click to browse</p>
                  <p className="text-xs text-gray-500 mt-1">Supports video, PDF, documents, and more</p>
                </label>
              </div>
              {uploadedFiles.length > 0 && (
                <div className="mt-4 space-y-2">
                  {uploadedFiles.map((file, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                      {file.name}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Submit */}
            <div className="flex gap-4">
              <Button 
                type="submit" 
                disabled={isPending}
                className="flex-1 bg-blue-600 hover:bg-blue-700 py-3"
              >
                {isPending ? "Submitting..." : "Submit for AI Vetting"}
              </Button>
              <Button type="button" variant="outline" className="flex-1 py-3">
                Save Draft
              </Button>
            </div>

            {/* Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-900">
                <strong>What happens next?</strong> Your course will go through our 5-stage AI vetting process (3-7 days). If approved, it enters distributed accreditation review by 20+ experts. You earn 35% of all course revenue.
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
