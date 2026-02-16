import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import {
  Star,
  CheckCircle2,
  Clock,
  AlertCircle,
  TrendingUp,
  Award,
  BookOpen,
  MessageSquare,
  Zap,
} from "lucide-react";

interface CourseReview {
  id: string;
  courseTitle: string;
  creator: string;
  field: string;
  status: "pending" | "in_review" | "completed";
  submittedAt: string;
  dueDate: string;
  crdReward: number;
}

interface ReviewerStats {
  totalReviews: number;
  crdEarned: number;
  reputationScore: number;
  acceptanceRate: number;
}

export default function ReviewerDashboard() {
  const { user, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState("pending");
  const [selectedReview, setSelectedReview] = useState<CourseReview | null>(null);
  const [scores, setScores] = useState({
    contentAccuracy: 75,
    pedagogy: 80,
    clarity: 85,
    engagement: 70,
    assessmentRigor: 78,
    practicalApplication: 82,
    accessibility: 72,
    innovation: 88,
  });

  // Mock data
  const mockReviews: CourseReview[] = [
    {
      id: "rev-001",
      courseTitle: "Advanced Machine Learning Specialization",
      creator: "Dr. Sarah Chen",
      field: "AI/ML",
      status: "pending",
      submittedAt: "2026-02-10",
      dueDate: "2026-02-17",
      crdReward: 200,
    },
    {
      id: "rev-002",
      courseTitle: "Cloud Architecture Fundamentals",
      creator: "John Smith",
      field: "Cloud Computing",
      status: "in_review",
      submittedAt: "2026-02-08",
      dueDate: "2026-02-15",
      crdReward: 175,
    },
    {
      id: "rev-003",
      courseTitle: "Cybersecurity Essentials",
      creator: "Emily Rodriguez",
      field: "Security",
      status: "completed",
      submittedAt: "2026-02-05",
      dueDate: "2026-02-12",
      crdReward: 200,
    },
  ];

  const stats: ReviewerStats = {
    totalReviews: 47,
    crdEarned: 8450,
    reputationScore: 94,
    acceptanceRate: 76,
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "in_review":
        return "bg-blue-100 text-blue-800";
      case "completed":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const calculateOverallScore = () => {
    const values = Object.values(scores);
    return Math.round(values.reduce((a, b) => a + b, 0) / values.length);
  };

  const getReviewRecommendation = (score: number) => {
    if (score >= 70) return { status: "PASS", color: "text-green-600", bg: "bg-green-50" };
    if (score >= 50) return { status: "CONDITIONAL_PASS", color: "text-yellow-600", bg: "bg-yellow-50" };
    return { status: "FAIL", color: "text-red-600", bg: "bg-red-50" };
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Login Required</h2>
          <p className="text-gray-600 mb-6">
            Please log in to access the reviewer dashboard.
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
            Reviewer Dashboard
          </h1>
          <p className="text-gray-600">
            Review courses, earn CRD rewards, and build your reputation
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="container py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Reviews</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {stats.totalReviews}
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
                <p className="text-gray-600 text-sm">CRD Earned</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {stats.crdEarned.toLocaleString()}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-purple-100 text-purple-600">
                <Zap className="w-6 h-6" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Reputation Score</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {stats.reputationScore}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-yellow-100 text-yellow-600">
                <Star className="w-6 h-6" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Acceptance Rate</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {stats.acceptanceRate}%
                </p>
              </div>
              <div className="p-3 rounded-lg bg-green-100 text-green-600">
                <TrendingUp className="w-6 h-6" />
              </div>
            </div>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="pending">Pending Reviews</TabsTrigger>
            <TabsTrigger value="in_review">In Review</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
            <TabsTrigger value="rewards">Rewards</TabsTrigger>
          </TabsList>

          {/* Pending Reviews Tab */}
          <TabsContent value="pending">
            <div className="space-y-4">
              {mockReviews
                .filter((r) => r.status === "pending")
                .map((review) => (
                  <Card
                    key={review.id}
                    className="p-6 cursor-pointer hover:shadow-lg transition-shadow"
                    onClick={() => setSelectedReview(review)}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900">
                          {review.courseTitle}
                        </h3>
                        <p className="text-gray-600">by {review.creator}</p>
                      </div>
                      <div className="text-right">
                        <Badge className={getStatusColor(review.status)}>
                          {review.status}
                        </Badge>
                        <p className="text-2xl font-bold text-purple-600 mt-2">
                          +{review.crdReward} CRD
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <span>{review.field}</span>
                      <span>Due: {review.dueDate}</span>
                    </div>
                    <Button
                      className="mt-4 bg-blue-600 hover:bg-blue-700"
                      onClick={() => setSelectedReview(review)}
                    >
                      Start Review
                    </Button>
                  </Card>
                ))}
            </div>
          </TabsContent>

          {/* In Review Tab */}
          <TabsContent value="in_review">
            <div className="space-y-4">
              {mockReviews
                .filter((r) => r.status === "in_review")
                .map((review) => (
                  <Card key={review.id} className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900">
                          {review.courseTitle}
                        </h3>
                        <p className="text-gray-600">by {review.creator}</p>
                      </div>
                      <Badge className={getStatusColor(review.status)}>
                        {review.status}
                      </Badge>
                    </div>
                    <div className="mb-4">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: "60%" }}
                        ></div>
                      </div>
                      <p className="text-sm text-gray-600 mt-2">60% Complete</p>
                    </div>
                    <Button variant="outline">Continue Review</Button>
                  </Card>
                ))}
            </div>
          </TabsContent>

          {/* Completed Tab */}
          <TabsContent value="completed">
            <div className="space-y-4">
              {mockReviews
                .filter((r) => r.status === "completed")
                .map((review) => (
                  <Card key={review.id} className="p-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <CheckCircle2 className="w-5 h-5 text-green-600" />
                          <h3 className="text-xl font-semibold text-gray-900">
                            {review.courseTitle}
                          </h3>
                        </div>
                        <p className="text-gray-600">by {review.creator}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-green-600">
                          +{review.crdReward} CRD
                        </p>
                        <p className="text-sm text-gray-600">Earned</p>
                      </div>
                    </div>
                  </Card>
                ))}
            </div>
          </TabsContent>

          {/* Rewards Tab */}
          <TabsContent value="rewards">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  CRD Rewards Breakdown
                </h2>
                <div className="space-y-4">
                  {[
                    { label: "Excellent Reviews (95-100)", crd: 200, count: 15 },
                    { label: "Good Reviews (80-94)", crd: 175, count: 22 },
                    { label: "Acceptable Reviews (70-79)", crd: 150, count: 10 },
                    { label: "Consensus Bonus", crd: 500, count: 1 },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div>
                        <p className="font-semibold text-gray-900">{item.label}</p>
                        <p className="text-sm text-gray-600">{item.count} reviews</p>
                      </div>
                      <p className="text-lg font-bold text-purple-600">
                        {item.crd * item.count} CRD
                      </p>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Reputation Tiers
                </h2>
                <div className="space-y-4">
                  {[
                    { tier: "Bronze", score: "0-50", benefits: "Basic reviewer" },
                    { tier: "Silver", score: "51-75", benefits: "Priority reviews" },
                    { tier: "Gold", score: "76-90", benefits: "1.2x CRD multiplier" },
                    { tier: "Platinum", score: "91-100", benefits: "1.5x CRD + voting rights" },
                  ].map((item) => (
                    <div
                      key={item.tier}
                      className="p-3 border border-gray-200 rounded-lg"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-gray-900">{item.tier}</p>
                          <p className="text-sm text-gray-600">Score: {item.score}</p>
                        </div>
                        <Award className="w-5 h-5 text-yellow-600" />
                      </div>
                      <p className="text-sm text-blue-600 mt-2">✓ {item.benefits}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Review Scoring Modal */}
        {selectedReview && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      Review: {selectedReview.courseTitle}
                    </h2>
                    <p className="text-gray-600">by {selectedReview.creator}</p>
                  </div>
                  <button
                    onClick={() => setSelectedReview(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                </div>

                {/* Scoring Rubric */}
                <div className="space-y-6 mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Quality Assessment Rubric
                  </h3>

                  {Object.entries(scores).map(([key, value]) => (
                    <div key={key}>
                      <div className="flex items-center justify-between mb-2">
                        <label className="font-medium text-gray-900">
                          {key
                            .replace(/([A-Z])/g, " $1")
                            .replace(/^./, (str) => str.toUpperCase())}
                        </label>
                        <span className="text-lg font-bold text-blue-600">
                          {value}/100
                        </span>
                      </div>
                      <Slider
                        value={[value]}
                        onValueChange={(val) =>
                          setScores({ ...scores, [key]: val[0] })
                        }
                        min={0}
                        max={100}
                        step={1}
                        className="w-full"
                      />
                    </div>
                  ))}
                </div>

                {/* Overall Score */}
                <div
                  className={`p-6 rounded-lg mb-6 ${getReviewRecommendation(calculateOverallScore()).bg}`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Overall Score</p>
                      <p className="text-4xl font-bold text-gray-900">
                        {calculateOverallScore()}/100
                      </p>
                    </div>
                    <div className="text-right">
                      <p className={`text-2xl font-bold ${getReviewRecommendation(calculateOverallScore()).color}`}>
                        {getReviewRecommendation(calculateOverallScore()).status}
                      </p>
                      <p className="text-sm text-gray-600 mt-2">
                        +{selectedReview.crdReward} CRD
                      </p>
                    </div>
                  </div>
                </div>

                {/* Comments */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Review Comments
                  </label>
                  <textarea
                    className="w-full border border-gray-300 rounded-lg p-3 text-gray-900 placeholder-gray-500"
                    rows={4}
                    placeholder="Provide constructive feedback for the course creator..."
                  />
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <Button
                    className="flex-1 bg-green-600 hover:bg-green-700"
                    onClick={() => setSelectedReview(null)}
                  >
                    Submit Review
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => setSelectedReview(null)}
                  >
                    Save Draft
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
