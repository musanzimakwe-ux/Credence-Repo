import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { trpc } from "@/lib/trpc";
import {
  BarChart3,
  TrendingUp,
  Users,
  BookOpen,
  DollarSign,
  CheckCircle2,
  Clock,
  AlertCircle,
  Plus,
  Eye,
  MessageSquare,
} from "lucide-react";

interface DegreeEnquiry {
  id: string;
  learnerName: string;
  targetDegree: string;
  miniDegreesCompleted: number;
  miniDegreesNeeded: number;
  status: "pending" | "proposed" | "accepted" | "completed";
  createdAt: string;
  proposalCount: number;
}

interface InstitutionalProposal {
  id: string;
  enquiryId: string;
  institutionName: string;
  proposedPrice: number;
  miniDegreesRequired: string[];
  timeline: string;
  status: "pending" | "accepted" | "rejected";
  createdAt: string;
}

export default function InstitutionDashboard() {
  const { user, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedEnquiry, setSelectedEnquiry] = useState<DegreeEnquiry | null>(
    null
  );

  // Mock data for demonstration
  const mockEnquiries: DegreeEnquiry[] = [
    {
      id: "enq-001",
      learnerName: "Alice Johnson",
      targetDegree: "B.S. Computer Science",
      miniDegreesCompleted: 3,
      miniDegreesNeeded: 5,
      status: "pending",
      createdAt: "2026-02-10",
      proposalCount: 0,
    },
    {
      id: "enq-002",
      learnerName: "Bob Smith",
      targetDegree: "M.S. Data Science",
      miniDegreesCompleted: 4,
      miniDegreesNeeded: 6,
      status: "proposed",
      createdAt: "2026-02-08",
      proposalCount: 2,
    },
    {
      id: "enq-003",
      learnerName: "Carol White",
      targetDegree: "B.A. Business Administration",
      miniDegreesCompleted: 5,
      miniDegreesNeeded: 5,
      status: "accepted",
      createdAt: "2026-02-05",
      proposalCount: 1,
    },
  ];

  const mockProposals: InstitutionalProposal[] = [
    {
      id: "prop-001",
      enquiryId: "enq-002",
      institutionName: "MIT",
      proposedPrice: 4500,
      miniDegreesRequired: ["Advanced ML", "Data Engineering", "Statistics"],
      timeline: "6 months",
      status: "pending",
      createdAt: "2026-02-09",
    },
    {
      id: "prop-002",
      enquiryId: "enq-002",
      institutionName: "Stanford",
      proposedPrice: 5200,
      miniDegreesRequired: [
        "ML Specialization",
        "Data Science Capstone",
        "Research Methods",
      ],
      timeline: "8 months",
      status: "pending",
      createdAt: "2026-02-09",
    },
  ];

  const stats = [
    {
      label: "Active Enquiries",
      value: "12",
      icon: BookOpen,
      color: "bg-blue-100 text-blue-600",
    },
    {
      label: "Pending Proposals",
      value: "5",
      icon: Clock,
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      label: "Accepted Degrees",
      value: "8",
      icon: CheckCircle2,
      color: "bg-green-100 text-green-600",
    },
    {
      label: "CRD Earned",
      value: "2,450",
      icon: TrendingUp,
      color: "bg-purple-100 text-purple-600",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "proposed":
        return "bg-blue-100 text-blue-800";
      case "accepted":
        return "bg-green-100 text-green-800";
      case "completed":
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
            Please log in to access the institutional dashboard.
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
            Institution Dashboard
          </h1>
          <p className="text-gray-600">
            Manage degree aggregation enquiries and proposals
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="container py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label} className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">{stat.label}</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">
                      {stat.value}
                    </p>
                  </div>
                  <div className={`p-3 rounded-lg ${stat.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="enquiries">Enquiries</TabsTrigger>
            <TabsTrigger value="proposals">Proposals</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Recent Enquiries */}
              <Card className="lg:col-span-2 p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Recent Enquiries
                </h2>
                <div className="space-y-4">
                  {mockEnquiries.slice(0, 3).map((enquiry) => (
                    <div
                      key={enquiry.id}
                      className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 cursor-pointer"
                      onClick={() => setSelectedEnquiry(enquiry)}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-semibold text-gray-900">
                            {enquiry.learnerName}
                          </h3>
                          <p className="text-sm text-gray-600">
                            {enquiry.targetDegree}
                          </p>
                        </div>
                        <Badge className={getStatusColor(enquiry.status)}>
                          {enquiry.status}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">
                          Progress: {enquiry.miniDegreesCompleted}/
                          {enquiry.miniDegreesNeeded} mini-degrees
                        </span>
                        <span className="text-blue-600 font-semibold">
                          {enquiry.proposalCount} proposals
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Quick Actions */}
              <Card className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Quick Actions
                </h2>
                <div className="space-y-3">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 justify-start">
                    <Plus className="w-4 h-4 mr-2" />
                    New Proposal
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    View All Enquiries
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                  >
                    <BarChart3 className="w-4 h-4 mr-2" />
                    View Analytics
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                  >
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Contact Support
                  </Button>
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* Enquiries Tab */}
          <TabsContent value="enquiries">
            <Card className="p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                All Enquiries
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">
                        Learner
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">
                        Target Degree
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">
                        Progress
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">
                        Status
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockEnquiries.map((enquiry) => (
                      <tr
                        key={enquiry.id}
                        className="border-b border-gray-200 hover:bg-gray-50"
                      >
                        <td className="py-3 px-4">{enquiry.learnerName}</td>
                        <td className="py-3 px-4">{enquiry.targetDegree}</td>
                        <td className="py-3 px-4">
                          <div className="w-32 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full"
                              style={{
                                width: `${(enquiry.miniDegreesCompleted / enquiry.miniDegreesNeeded) * 100}%`,
                              }}
                            ></div>
                          </div>
                          <span className="text-sm text-gray-600">
                            {enquiry.miniDegreesCompleted}/
                            {enquiry.miniDegreesNeeded}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <Badge className={getStatusColor(enquiry.status)}>
                            {enquiry.status}
                          </Badge>
                        </td>
                        <td className="py-3 px-4">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setSelectedEnquiry(enquiry)}
                          >
                            View
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </TabsContent>

          {/* Proposals Tab */}
          <TabsContent value="proposals">
            <Card className="p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Your Proposals
              </h2>
              <div className="space-y-4">
                {mockProposals.map((proposal) => (
                  <div
                    key={proposal.id}
                    className="border border-gray-200 rounded-lg p-4"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {proposal.institutionName} - {proposal.timeline}
                        </h3>
                        <p className="text-sm text-gray-600">
                          For enquiry: {proposal.enquiryId}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-gray-900">
                          ${proposal.proposedPrice}
                        </p>
                        <Badge className={getStatusColor(proposal.status)}>
                          {proposal.status}
                        </Badge>
                      </div>
                    </div>
                    <div className="mb-3">
                      <p className="text-sm font-semibold text-gray-900 mb-2">
                        Required Mini-Degrees:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {proposal.miniDegreesRequired.map((degree, idx) => (
                          <Badge key={idx} variant="outline">
                            {degree}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                        View Details
                      </Button>
                      {proposal.status === "pending" && (
                        <>
                          <Button
                            size="sm"
                            variant="outline"
                          >
                            Edit
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-red-600"
                          >
                            Withdraw
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Proposal Conversion Rate
                </h2>
                <div className="text-center py-8">
                  <p className="text-5xl font-bold text-blue-600">68%</p>
                  <p className="text-gray-600 mt-2">
                    of proposals accepted by learners
                  </p>
                  <div className="mt-4 text-sm text-gray-600">
                    <p>Accepted: 17 / Total: 25</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Revenue This Month
                </h2>
                <div className="text-center py-8">
                  <p className="text-5xl font-bold text-green-600">$12,450</p>
                  <p className="text-gray-600 mt-2">from 5 completed degrees</p>
                  <div className="mt-4 text-sm text-gray-600">
                    <p>Average: $2,490 per degree</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 lg:col-span-2">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Top Performing Fields
                </h2>
                <div className="space-y-4">
                  {[
                    { field: "Data Science", count: 12, revenue: 18000 },
                    { field: "Cloud Engineering", count: 8, revenue: 12000 },
                    { field: "Cybersecurity", count: 6, revenue: 9000 },
                    { field: "AI/ML", count: 5, revenue: 7500 },
                  ].map((item) => (
                    <div key={item.field} className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-gray-900">
                          {item.field}
                        </p>
                        <p className="text-sm text-gray-600">
                          {item.count} degrees
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">
                          ${item.revenue.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
