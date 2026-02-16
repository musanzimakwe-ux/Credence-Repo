import { useAuth } from "@/_core/hooks/useAuth";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart3, BookOpen, Award, TrendingUp } from "lucide-react";

export default function Dashboard() {
  const { user } = useAuth();
  const userRole = user?.userType || "learner";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 py-8">
        <div className="container">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Your Dashboard</h1>
          <p className="text-lg text-gray-600">Welcome back, {user?.name || "User"}</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container py-12">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Active Enrollments</p>
                <p className="text-3xl font-bold text-gray-900">3</p>
              </div>
              <BookOpen className="w-8 h-8 text-blue-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Credentials Earned</p>
                <p className="text-3xl font-bold text-gray-900">2</p>
              </div>
              <Award className="w-8 h-8 text-teal-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">CRD Balance</p>
                <p className="text-3xl font-bold text-gray-900">450</p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Learning Progress</p>
                <p className="text-3xl font-bold text-gray-900">65%</p>
              </div>
              <BarChart3 className="w-8 h-8 text-purple-600" />
            </div>
          </div>
        </div>

        {/* Active Enrollments */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Active Enrollments</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <div className="h-32 bg-gradient-to-br from-blue-500 to-teal-500" />
                <div className="p-6">
                  <h3 className="font-bold text-gray-900 mb-2">Advanced Medical Certification</h3>
                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span>Progress</span>
                      <span>65%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: "65%" }} />
                    </div>
                  </div>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">Continue Learning</Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Credentials */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Credentials</h2>
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="divide-y divide-gray-200">
              {[1, 2].map((i) => (
                <div key={i} className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <Award className="w-8 h-8 text-teal-600" />
                    <div>
                      <p className="font-semibold text-gray-900">Advanced Medical Certification</p>
                      <p className="text-sm text-gray-600">Issued on Feb 12, 2026</p>
                    </div>
                  </div>
                  <Button variant="outline" className="text-sm">Verify</Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
