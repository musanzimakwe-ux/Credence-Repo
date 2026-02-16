import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  BookOpen,
  Award,
  Share2,
  Download,
  CheckCircle2,
  Clock,
  TrendingUp,
  Zap,
  Lock,
  Globe,
  Copy,
} from "lucide-react";

interface EnrolledCourse {
  id: string;
  title: string;
  institution: string;
  field: string;
  progress: number;
  status: "in_progress" | "completed" | "not_started";
  enrolledDate: string;
  completionDate?: string;
  certificateUrl?: string;
}

interface Credential {
  id: string;
  title: string;
  issuer: string;
  issuedDate: string;
  expiryDate?: string;
  blockchainHash: string;
  ipfsHash: string;
  verified: boolean;
  credentialUrl: string;
}

interface LearnerStats {
  coursesCompleted: number;
  credentialsEarned: number;
  totalHoursLearned: number;
  currentStreak: number;
}

export default function LearnerProgress() {
  const { user, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedCredential, setSelectedCredential] = useState<Credential | null>(null);
  const [shareMode, setShareMode] = useState<"public" | "private">("private");

  // Mock data
  const mockCourses: EnrolledCourse[] = [
    {
      id: "course-001",
      title: "Advanced Machine Learning",
      institution: "Stanford University",
      field: "AI/ML",
      progress: 85,
      status: "in_progress",
      enrolledDate: "2026-01-15",
    },
    {
      id: "course-002",
      title: "Cloud Architecture Fundamentals",
      institution: "AWS Academy",
      field: "Cloud Computing",
      progress: 100,
      status: "completed",
      enrolledDate: "2025-11-20",
      completionDate: "2026-01-30",
      certificateUrl: "https://credence.io/certs/cloud-arch-001",
    },
    {
      id: "course-003",
      title: "Cybersecurity Essentials",
      institution: "MIT",
      field: "Security",
      progress: 0,
      status: "not_started",
      enrolledDate: "2026-02-01",
    },
  ];

  const mockCredentials: Credential[] = [
    {
      id: "cred-001",
      title: "Cloud Architecture Fundamentals",
      issuer: "AWS Academy",
      issuedDate: "2026-01-30",
      blockchainHash: "0x1234567890abcdef1234567890abcdef12345678",
      ipfsHash: "QmXxXxXxXxXxXxXxXxXxXxXxXxXxXxXxXxXxXxXxXx",
      verified: true,
      credentialUrl: "https://credence.io/credentials/cred-001",
    },
    {
      id: "cred-002",
      title: "Data Science Specialization",
      issuer: "Coursera",
      issuedDate: "2025-12-15",
      blockchainHash: "0xabcdefabcdefabcdefabcdefabcdefabcdefabcd",
      ipfsHash: "QmYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyYy",
      verified: true,
      credentialUrl: "https://credence.io/credentials/cred-002",
    },
  ];

  const stats: LearnerStats = {
    coursesCompleted: 2,
    credentialsEarned: 2,
    totalHoursLearned: 156,
    currentStreak: 12,
  };

  const getProgressColor = (progress: number) => {
    if (progress === 100) return "bg-green-600";
    if (progress >= 50) return "bg-blue-600";
    return "bg-yellow-600";
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800";
      case "in_progress":
        return "bg-blue-100 text-blue-800";
      case "not_started":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Login Required</h2>
          <p className="text-gray-600 mb-6">
            Please log in to view your learning progress and credentials.
          </p>
          <Button className="bg-blue-600 hover:bg-blue-700">Sign In</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="container py-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Your Learning Journey
          </h1>
          <p className="text-gray-600">
            Track your progress, manage credentials, and build your professional portfolio
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="container py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Courses Completed</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {stats.coursesCompleted}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-green-100 text-green-600">
                <CheckCircle2 className="w-6 h-6" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Credentials Earned</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {stats.credentialsEarned}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-purple-100 text-purple-600">
                <Award className="w-6 h-6" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Hours Learned</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {stats.totalHoursLearned}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-blue-100 text-blue-600">
                <BookOpen className="w-6 h-6" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Current Streak</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {stats.currentStreak} days
                </p>
              </div>
              <div className="p-3 rounded-lg bg-yellow-100 text-yellow-600">
                <Zap className="w-6 h-6" />
              </div>
            </div>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="courses">Courses</TabsTrigger>
            <TabsTrigger value="credentials">Credentials</TabsTrigger>
            <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Active Courses */}
              <Card className="lg:col-span-2 p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Active Courses
                </h2>
                <div className="space-y-4">
                  {mockCourses
                    .filter((c) => c.status === "in_progress")
                    .map((course) => (
                      <div
                        key={course.id}
                        className="border border-gray-200 rounded-lg p-4"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="font-semibold text-gray-900">
                              {course.title}
                            </h3>
                            <p className="text-sm text-gray-600">
                              {course.institution}
                            </p>
                          </div>
                          <Badge className="bg-blue-100 text-blue-800">
                            In Progress
                          </Badge>
                        </div>
                        <div className="mb-2">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-medium text-gray-700">
                              Progress
                            </span>
                            <span className="text-sm font-bold text-gray-900">
                              {course.progress}%
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full ${getProgressColor(course.progress)}`}
                              style={{ width: `${course.progress}%` }}
                            ></div>
                          </div>
                        </div>
                        <Button
                          size="sm"
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          Continue Learning
                        </Button>
                      </div>
                    ))}
                </div>
              </Card>

              {/* Recent Credentials */}
              <Card className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Recent Credentials
                </h2>
                <div className="space-y-3">
                  {mockCredentials.slice(0, 2).map((cred) => (
                    <div
                      key={cred.id}
                      className="border border-gray-200 rounded-lg p-3 hover:bg-gray-50 cursor-pointer"
                      onClick={() => setSelectedCredential(cred)}
                    >
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-gray-900 text-sm truncate">
                            {cred.title}
                          </p>
                          <p className="text-xs text-gray-600">
                            {cred.issuer}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* Courses Tab */}
          <TabsContent value="courses">
            <Card className="p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                All Enrolled Courses
              </h2>
              <div className="space-y-4">
                {mockCourses.map((course) => (
                  <div
                    key={course.id}
                    className="border border-gray-200 rounded-lg p-4"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {course.title}
                        </h3>
                        <p className="text-gray-600">{course.institution}</p>
                      </div>
                      <Badge className={getStatusBadge(course.status)}>
                        {course.status === "completed"
                          ? "Completed"
                          : course.status === "in_progress"
                          ? "In Progress"
                          : "Not Started"}
                      </Badge>
                    </div>

                    {course.status !== "not_started" && (
                      <div className="mb-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-gray-700">
                            Progress
                          </span>
                          <span className="text-sm font-bold text-gray-900">
                            {course.progress}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${getProgressColor(course.progress)}`}
                            style={{ width: `${course.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                      <span>Enrolled: {course.enrolledDate}</span>
                      {course.completionDate && (
                        <span>Completed: {course.completionDate}</span>
                      )}
                    </div>

                    <div className="flex gap-2">
                      {course.status === "in_progress" && (
                        <Button
                          size="sm"
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          Continue
                        </Button>
                      )}
                      {course.status === "completed" && (
                        <>
                          <Button
                            size="sm"
                            variant="outline"
                            className="gap-1"
                          >
                            <Download className="w-4 h-4" />
                            Certificate
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="gap-1"
                          >
                            <Share2 className="w-4 h-4" />
                            Share
                          </Button>
                        </>
                      )}
                      {course.status === "not_started" && (
                        <Button
                          size="sm"
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          Start Course
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Credentials Tab */}
          <TabsContent value="credentials">
            <Card className="p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Your Blockchain Credentials
              </h2>
              <div className="space-y-4">
                {mockCredentials.map((cred) => (
                  <div
                    key={cred.id}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-start gap-3">
                        <div className="p-2 rounded-lg bg-green-100">
                          <CheckCircle2 className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">
                            {cred.title}
                          </h3>
                          <p className="text-gray-600">{cred.issuer}</p>
                          <p className="text-sm text-gray-500">
                            Issued: {cred.issuedDate}
                          </p>
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-800 gap-1">
                        <Globe className="w-3 h-3" />
                        Verified
                      </Badge>
                    </div>

                    {/* Blockchain Info */}
                    <div className="bg-gray-50 rounded-lg p-3 mb-3 space-y-2">
                      <div>
                        <p className="text-xs font-semibold text-gray-600 mb-1">
                          Blockchain Hash
                        </p>
                        <div className="flex items-center gap-2">
                          <code className="text-xs bg-white p-2 rounded border border-gray-200 flex-1 overflow-x-auto font-mono">
                            {cred.blockchainHash.substring(0, 20)}...
                          </code>
                          <button className="p-2 hover:bg-gray-200 rounded">
                            <Copy className="w-4 h-4 text-gray-600" />
                          </button>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-gray-600 mb-1">
                          IPFS Hash
                        </p>
                        <div className="flex items-center gap-2">
                          <code className="text-xs bg-white p-2 rounded border border-gray-200 flex-1 overflow-x-auto font-mono">
                            {cred.ipfsHash.substring(0, 20)}...
                          </code>
                          <button className="p-2 hover:bg-gray-200 rounded">
                            <Copy className="w-4 h-4 text-gray-600" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        className="bg-blue-600 hover:bg-blue-700 gap-1"
                        onClick={() => setSelectedCredential(cred)}
                      >
                        <Globe className="w-4 h-4" />
                        Verify On-Chain
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="gap-1"
                      >
                        <Share2 className="w-4 h-4" />
                        Share
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="gap-1"
                      >
                        <Download className="w-4 h-4" />
                        Download
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Portfolio Tab */}
          <TabsContent value="portfolio">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Portfolio Settings */}
              <Card className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Portfolio Settings
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Portfolio Visibility
                    </label>
                    <select className="w-full border border-gray-300 rounded-lg p-2 text-gray-900">
                      <option>Public - Anyone can view</option>
                      <option>Private - Only you</option>
                      <option>Shared - With selected employers</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Portfolio URL
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value="credence.io/portfolio/user-123"
                        readOnly
                        className="flex-1 border border-gray-300 rounded-lg p-2 text-gray-600 bg-gray-50"
                      />
                      <button className="p-2 hover:bg-gray-100 rounded">
                        <Copy className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  </div>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">
                    Update Settings
                  </Button>
                </div>
              </Card>

              {/* Portfolio Preview */}
              <Card className="lg:col-span-2 p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Portfolio Preview
                </h2>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Award className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Your Professional Portfolio
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Showcase your credentials, courses, and achievements to employers
                  </p>
                  <div className="space-y-3">
                    <div className="bg-gray-50 rounded-lg p-3 text-left">
                      <p className="text-sm font-semibold text-gray-900">
                        ✓ {stats.credentialsEarned} Verified Credentials
                      </p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3 text-left">
                      <p className="text-sm font-semibold text-gray-900">
                        ✓ {stats.coursesCompleted} Completed Courses
                      </p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3 text-left">
                      <p className="text-sm font-semibold text-gray-900">
                        ✓ {stats.totalHoursLearned} Hours of Learning
                      </p>
                    </div>
                  </div>
                  <Button className="w-full mt-4 bg-blue-600 hover:bg-blue-700">
                    View Public Portfolio
                  </Button>
                </div>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
