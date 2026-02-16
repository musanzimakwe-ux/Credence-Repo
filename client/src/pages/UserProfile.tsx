import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { User, BookOpen, Award, Share2, Download, Edit, LogOut, Mail, MapPin, Calendar, Zap } from "lucide-react";
import { useState } from "react";
import { trpc } from "@/lib/trpc";

export default function UserProfile() {
  const { user, isAuthenticated, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<"overview" | "courses" | "credentials" | "portfolio">("overview");
  const [portfolioVisibility, setPortfolioVisibility] = useState<"public" | "private" | "shared">("private");
  const [showPortfolioUrl, setShowPortfolioUrl] = useState(false);

  // Fetch user data
  const { data: enrollments = [], isLoading: enrollmentsLoading } = trpc.course.getEnrollments.useQuery(
    (user?.id as any) || "",
    { enabled: isAuthenticated && !!user?.id }
  );

  const { data: credentials = [], isLoading: credentialsLoading } = trpc.credential.getCredentials.useQuery(
    (user?.id as any) || "",
    { enabled: isAuthenticated && !!user?.id }
  );

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Please log in to view your profile</p>
          <Button className="bg-blue-600 hover:bg-blue-700">Sign In</Button>
        </div>
      </div>
    );
  }

  // Calculate stats
  const completedCourses = enrollments.filter((e: any) => e.status === "completed").length;
  const inProgressCourses = enrollments.filter((e: any) => e.status === "in_progress").length;
  const totalHours = enrollments.reduce((sum: number, e: any) => sum + (e.course?.totalHours || 0), 0);
  const portfolioUrl = `${window.location.origin}/portfolio/${user.id}`;

  const copyPortfolioUrl = () => {
    navigator.clipboard.writeText(portfolioUrl);
    alert("Portfolio URL copied to clipboard!");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with Profile Info */}
      <div className="bg-white border-b border-gray-200">
        <div className="container py-8">
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
            <div className="flex gap-6 items-start">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-teal-500 rounded-full flex items-center justify-center">
                <User className="w-12 h-12 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">{user.name || "User"}</h1>
                <p className="text-gray-600 flex items-center gap-2 mt-1">
                  <Mail className="w-4 h-4" />
                  {user.email}
                </p>
                <p className="text-gray-600 flex items-center gap-2 mt-1">
                  <Calendar className="w-4 h-4" />
                  Member since {new Date(user.createdAt || Date.now()).toLocaleDateString()}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="gap-2">
                <Edit className="w-4 h-4" />
                Edit Profile
              </Button>
              <Button
                variant="outline"
                className="gap-2 text-red-600 hover:text-red-700"
                onClick={() => {
                  logout();
                }}
              >
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <div className="bg-blue-50 rounded-lg p-4">
              <p className="text-sm text-gray-600">Courses Completed</p>
              <p className="text-3xl font-bold text-blue-600">{completedCourses}</p>
            </div>
            <div className="bg-green-50 rounded-lg p-4">
              <p className="text-sm text-gray-600">In Progress</p>
              <p className="text-3xl font-bold text-green-600">{inProgressCourses}</p>
            </div>
            <div className="bg-purple-50 rounded-lg p-4">
              <p className="text-sm text-gray-600">Credentials Earned</p>
              <p className="text-3xl font-bold text-purple-600">{credentials.length}</p>
            </div>
            <div className="bg-orange-50 rounded-lg p-4">
              <p className="text-sm text-gray-600">Learning Hours</p>
              <p className="text-3xl font-bold text-orange-600">{totalHours}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="container">
          <div className="flex gap-8">
            {["overview", "courses", "credentials", "portfolio"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`py-4 px-2 font-medium border-b-2 transition-colors ${
                  activeTab === tab
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container py-8">
        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Learning Overview</h2>
              <Card className="p-6 mb-6">
                <h3 className="font-bold text-gray-900 mb-4">Recent Activity</h3>
                {enrollments.length === 0 ? (
                  <p className="text-gray-600">No courses enrolled yet. Start learning today!</p>
                ) : (
                  <div className="space-y-3">
                    {enrollments.slice(0, 3).map((enrollment: any) => (
                      <div key={enrollment.id} className="flex items-center justify-between pb-3 border-b last:border-b-0">
                        <div className="flex items-center gap-3">
                          <BookOpen className="w-5 h-5 text-blue-600" />
                          <div>
                            <p className="font-medium text-gray-900">{enrollment.course?.title}</p>
                            <p className="text-sm text-gray-600">
                              Progress: {enrollment.progressPercentage || 0}%
                            </p>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          enrollment.status === "completed" ? "bg-green-100 text-green-700" :
                          enrollment.status === "in_progress" ? "bg-blue-100 text-blue-700" :
                          "bg-gray-100 text-gray-700"
                        }`}>
                          {enrollment.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Browse Courses
                </Button>
                <Button className="w-full" variant="outline">
                  <Award className="w-4 h-4 mr-2" />
                  View Credentials
                </Button>
                <Button className="w-full" variant="outline">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share Portfolio
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Courses Tab */}
        {activeTab === "courses" && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">My Courses</h2>
            {enrollmentsLoading ? (
              <p className="text-gray-600">Loading courses...</p>
            ) : enrollments.length === 0 ? (
              <Card className="p-8 text-center">
                <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-4">You haven't enrolled in any courses yet</p>
                <Button className="bg-blue-600 hover:bg-blue-700">Browse Courses</Button>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {enrollments.map((enrollment: any) => (
                  <Card key={enrollment.id} className="p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="font-bold text-gray-900">{enrollment.course?.title}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        enrollment.status === "completed" ? "bg-green-100 text-green-700" :
                        enrollment.status === "in_progress" ? "bg-blue-100 text-blue-700" :
                        "bg-gray-100 text-gray-700"
                      }`}>
                        {enrollment.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">{enrollment.course?.description?.substring(0, 100)}...</p>
                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-gray-600">Progress</span>
                        <span className="font-bold text-gray-900">{enrollment.progressPercentage || 0}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full transition-all"
                          style={{ width: `${enrollment.progressPercentage || 0}%` }}
                        />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button className="flex-1 bg-blue-600 hover:bg-blue-700 text-sm">Continue</Button>
                      {enrollment.status === "completed" && (
                        <Button className="flex-1" variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-1" />
                          Certificate
                        </Button>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Credentials Tab */}
        {activeTab === "credentials" && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Earned Credentials</h2>
            {credentialsLoading ? (
              <p className="text-gray-600">Loading credentials...</p>
            ) : credentials.length === 0 ? (
              <Card className="p-8 text-center">
                <Award className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-4">You haven't earned any credentials yet</p>
                <p className="text-sm text-gray-500">Complete courses to earn blockchain-verified credentials</p>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {credentials.map((credential: any) => (
                  <Card key={credential.id} className="p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <Award className="w-8 h-8 text-yellow-500" />
                        <h3 className="font-bold text-gray-900">{credential.courseName}</h3>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">Issued by: {credential.issuer}</p>
                    <div className="bg-gray-50 rounded p-3 mb-4 text-xs font-mono text-gray-700 break-all">
                      {credential.blockchainHash?.substring(0, 32)}...
                    </div>
                    <div className="flex gap-2">
                      <Button className="flex-1 bg-blue-600 hover:bg-blue-700 text-sm gap-2">
                        <Share2 className="w-4 h-4" />
                        Share
                      </Button>
                      <Button className="flex-1" variant="outline" size="sm" gap-2>
                        <Download className="w-4 h-4" />
                        Download
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Portfolio Tab */}
        {activeTab === "portfolio" && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Professional Portfolio</h2>
            <Card className="p-8">
              <div className="mb-6">
                <h3 className="font-bold text-gray-900 mb-4">Portfolio Settings</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">Portfolio Visibility</label>
                    <div className="flex gap-4">
                      {["public", "private", "shared"].map((visibility) => (
                        <label key={visibility} className="flex items-center gap-2">
                          <input
                            type="radio"
                            name="visibility"
                            value={visibility}
                            checked={portfolioVisibility === visibility}
                            onChange={(e) => setPortfolioVisibility(e.target.value as any)}
                            className="w-4 h-4"
                          />
                          <span className="text-sm text-gray-700 capitalize">{visibility}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t pt-6">
                <h3 className="font-bold text-gray-900 mb-4">Share Your Portfolio</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Share your portfolio URL with employers and peers to showcase your credentials and learning achievements.
                </p>
                <div className="flex gap-2 mb-4">
                  <div className="flex-1 bg-gray-50 rounded p-3 text-sm font-mono text-gray-700 break-all">
                    {portfolioUrl}
                  </div>
                  <Button onClick={copyPortfolioUrl} className="bg-blue-600 hover:bg-blue-700">
                    <Share2 className="w-4 h-4" />
                  </Button>
                </div>
                <Button variant="outline" className="w-full" onClick={() => setShowPortfolioUrl(!showPortfolioUrl)}>
                  Preview Portfolio
                </Button>
              </div>

              {showPortfolioUrl && (
                <div className="border-t mt-6 pt-6">
                  <h3 className="font-bold text-gray-900 mb-4">Portfolio Preview</h3>
                  <div className="bg-gray-50 rounded p-6">
                    <h4 className="font-bold text-gray-900 mb-2">{user.name || "User"}'s Portfolio</h4>
                    <p className="text-sm text-gray-600 mb-4">
                      {completedCourses} courses completed • {credentials.length} credentials earned • {totalHours} learning hours
                    </p>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm font-medium text-gray-900 mb-2">Recent Credentials:</p>
                        {credentials.slice(0, 3).map((cred: any) => (
                          <p key={cred.id} className="text-sm text-gray-600">• {cred.courseName}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
