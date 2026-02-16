import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  CheckCircle2,
  AlertCircle,
  Download,
  Share2,
  Globe,
  Lock,
  Shield,
  TrendingUp,
} from "lucide-react";

interface VerifiedCredential {
  id: string;
  credentialHash: string;
  learnerName: string;
  learnerEmail: string;
  courseTitle: string;
  issuer: string;
  issuedDate: string;
  expiryDate?: string;
  blockchainHash: string;
  ipfsHash: string;
  verified: boolean;
  verificationDate: string;
  skills: string[];
  proficiencyLevel: "beginner" | "intermediate" | "advanced" | "expert";
}

export default function EmployerVerification() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<VerifiedCredential[]>([]);
  const [selectedCredential, setSelectedCredential] = useState<VerifiedCredential | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  // Mock verified credentials
  const mockCredentials: VerifiedCredential[] = [
    {
      id: "cred-001",
      credentialHash: "0x1234567890abcdef1234567890abcdef12345678",
      learnerName: "Alice Johnson",
      learnerEmail: "alice@example.com",
      courseTitle: "Cloud Architecture Fundamentals",
      issuer: "AWS Academy",
      issuedDate: "2026-01-30",
      blockchainHash: "0x1234567890abcdef1234567890abcdef12345678",
      ipfsHash: "QmXxXxXxXxXxXxXxXxXxXxXxXxXxXxXxXxXxXxXxXx",
      verified: true,
      verificationDate: "2026-01-30",
      skills: ["AWS", "Cloud Computing", "Architecture Design", "DevOps"],
      proficiencyLevel: "advanced",
    },
    {
      id: "cred-002",
      credentialHash: "0xabcdefabcdefabcdefabcdefabcdefabcdefabcd",
      learnerName: "Bob Smith",
      learnerEmail: "bob@example.com",
      courseTitle: "Data Science Specialization",
      issuer: "Coursera",
      issuedDate: "2025-12-15",
      blockchainHash: "0xabcdefabcdefabcdefabcdefabcdefabcdefabcd",
      ipfsHash: "QmYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyYyYy",
      verified: true,
      verificationDate: "2025-12-15",
      skills: ["Python", "Machine Learning", "Data Analysis", "SQL"],
      proficiencyLevel: "expert",
    },
  ];

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    setTimeout(() => {
      const results = mockCredentials.filter(
        (cred) =>
          cred.learnerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          cred.learnerEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
          cred.courseTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
          cred.credentialHash.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchResults(results);
      setIsSearching(false);
    }, 500);
  };

  const getProficiencyColor = (level: string) => {
    switch (level) {
      case "beginner":
        return "bg-yellow-100 text-yellow-800";
      case "intermediate":
        return "bg-blue-100 text-blue-800";
      case "advanced":
        return "bg-purple-100 text-purple-800";
      case "expert":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="container py-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Credential Verification Portal
          </h1>
          <p className="text-gray-600">
            Verify learner credentials on the blockchain and access verified skill profiles
          </p>
        </div>
      </div>

      {/* Search Section */}
      <div className="container py-8">
        <Card className="p-8 bg-gradient-to-r from-blue-50 to-teal-50">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Verify Credentials
          </h2>
          <div className="flex gap-3">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search by learner name, email, credential hash, or course title..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <Button
              onClick={handleSearch}
              disabled={isSearching}
              className="bg-blue-600 hover:bg-blue-700 gap-2 px-6"
            >
              <Search className="w-4 h-4" />
              {isSearching ? "Searching..." : "Search"}
            </Button>
          </div>
        </Card>

        {/* Search Results */}
        {searchResults.length > 0 && (
          <div className="mt-8 space-y-4">
            <h3 className="text-xl font-bold text-gray-900">
              Found {searchResults.length} credential(s)
            </h3>
            {searchResults.map((credential) => (
              <Card
                key={credential.id}
                className="p-6 hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => setSelectedCredential(credential)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">
                      {credential.learnerName}
                    </h3>
                    <p className="text-gray-600">{credential.learnerEmail}</p>
                  </div>
                  <Badge className="bg-green-100 text-green-800 gap-1">
                    <CheckCircle2 className="w-4 h-4" />
                    Verified
                  </Badge>
                </div>

                <div className="mb-4">
                  <p className="font-semibold text-gray-900 mb-1">
                    {credential.courseTitle}
                  </p>
                  <p className="text-sm text-gray-600">
                    Issued by {credential.issuer} on {credential.issuedDate}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {credential.skills.map((skill) => (
                    <Badge key={skill} variant="outline">
                      {skill}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <Badge className={getProficiencyColor(credential.proficiencyLevel)}>
                    {credential.proficiencyLevel.charAt(0).toUpperCase() +
                      credential.proficiencyLevel.slice(1)}{" "}
                    Level
                  </Badge>
                  <Button
                    size="sm"
                    className="bg-blue-600 hover:bg-blue-700"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedCredential(credential);
                    }}
                  >
                    View Details
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* No Results */}
        {searchQuery && searchResults.length === 0 && !isSearching && (
          <Card className="mt-8 p-8 text-center">
            <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No credentials found
            </h3>
            <p className="text-gray-600">
              Try searching with a different query or credential hash
            </p>
          </Card>
        )}

        {/* Credential Details Modal */}
        {selectedCredential && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="p-8">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      {selectedCredential.learnerName}
                    </h2>
                    <p className="text-gray-600">{selectedCredential.learnerEmail}</p>
                  </div>
                  <button
                    onClick={() => setSelectedCredential(null)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    ✕
                  </button>
                </div>

                {/* Verification Status */}
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span className="font-semibold text-green-900">
                      Verified on Blockchain
                    </span>
                  </div>
                  <p className="text-sm text-green-800">
                    This credential has been verified on the Polygon blockchain and is
                    immutable
                  </p>
                </div>

                {/* Credential Info */}
                <div className="space-y-4 mb-6">
                  <div className="border-b border-gray-200 pb-4">
                    <p className="text-sm font-semibold text-gray-600 mb-1">
                      Course Title
                    </p>
                    <p className="text-lg text-gray-900">
                      {selectedCredential.courseTitle}
                    </p>
                  </div>

                  <div className="border-b border-gray-200 pb-4">
                    <p className="text-sm font-semibold text-gray-600 mb-1">
                      Issuing Institution
                    </p>
                    <p className="text-lg text-gray-900">{selectedCredential.issuer}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="border-b border-gray-200 pb-4">
                      <p className="text-sm font-semibold text-gray-600 mb-1">
                        Issued Date
                      </p>
                      <p className="text-gray-900">{selectedCredential.issuedDate}</p>
                    </div>
                    {selectedCredential.expiryDate && (
                      <div className="border-b border-gray-200 pb-4">
                        <p className="text-sm font-semibold text-gray-600 mb-1">
                          Expiry Date
                        </p>
                        <p className="text-gray-900">{selectedCredential.expiryDate}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Skills */}
                <div className="mb-6">
                  <p className="text-sm font-semibold text-gray-600 mb-3">
                    Verified Skills
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedCredential.skills.map((skill) => (
                      <Badge key={skill} className="bg-blue-100 text-blue-800">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Proficiency Level */}
                <div className="mb-6">
                  <p className="text-sm font-semibold text-gray-600 mb-2">
                    Proficiency Level
                  </p>
                  <Badge className={getProficiencyColor(selectedCredential.proficiencyLevel)}>
                    {selectedCredential.proficiencyLevel.charAt(0).toUpperCase() +
                      selectedCredential.proficiencyLevel.slice(1)}
                  </Badge>
                </div>

                {/* Blockchain Info */}
                <div className="bg-gray-50 rounded-lg p-4 mb-6 space-y-3">
                  <p className="font-semibold text-gray-900 mb-3">Blockchain Details</p>

                  <div>
                    <p className="text-xs font-semibold text-gray-600 mb-1">
                      Blockchain Hash
                    </p>
                    <div className="flex items-center gap-2">
                      <code className="text-xs bg-white p-2 rounded border border-gray-200 flex-1 overflow-x-auto font-mono">
                        {selectedCredential.blockchainHash}
                      </code>
                      <button className="p-2 hover:bg-gray-200 rounded">
                        <Shield className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-gray-600 mb-1">
                      IPFS Hash
                    </p>
                    <div className="flex items-center gap-2">
                      <code className="text-xs bg-white p-2 rounded border border-gray-200 flex-1 overflow-x-auto font-mono">
                        {selectedCredential.ipfsHash}
                      </code>
                      <button className="p-2 hover:bg-gray-200 rounded">
                        <Globe className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-gray-600 mb-1">
                      Verification Date
                    </p>
                    <p className="text-sm text-gray-900">
                      {selectedCredential.verificationDate}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <Button className="flex-1 bg-blue-600 hover:bg-blue-700 gap-2">
                    <Download className="w-4 h-4" />
                    Download Credential
                  </Button>
                  <Button variant="outline" className="flex-1 gap-2">
                    <Share2 className="w-4 h-4" />
                    Share
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setSelectedCredential(null)}
                  >
                    Close
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 rounded-lg bg-blue-100">
                <Shield className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Immutable Records</h3>
            </div>
            <p className="text-gray-600 text-sm">
              All credentials are anchored on the Polygon blockchain, ensuring
              immutability and tamper-proof verification.
            </p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 rounded-lg bg-green-100">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Instant Verification</h3>
            </div>
            <p className="text-gray-600 text-sm">
              Verify credentials instantly by searching learner information or
              credential hashes without manual verification.
            </p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 rounded-lg bg-purple-100">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Skill Analytics</h3>
            </div>
            <p className="text-gray-600 text-sm">
              Access verified skill profiles and proficiency levels to make
              informed hiring decisions.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
