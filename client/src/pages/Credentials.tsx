import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Award, Share2, Download, CheckCircle2, ExternalLink } from "lucide-react";
import { useState } from "react";

export default function Credentials() {
  const { user } = useAuth();
  const [selectedCredential, setSelectedCredential] = useState<any>(null);
  const [shareLink, setShareLink] = useState("");

  const credentials = [
    {
      id: 1,
      title: "Advanced Medical Certification",
      issuer: "Johns Hopkins University",
      issuedDate: "2026-02-12",
      expiryDate: "2028-02-12",
      blockchainHash: "0x7a3f5c2e8d9b1a4f6c3e2d1b9a8f7e6d",
      credentialUrl: "https://credence.io/verify/0x7a3f5c2e8d9b1a4f6c3e2d1b9a8f7e6d",
      status: "verified",
      skills: ["Medical Diagnosis", "Patient Care", "Clinical Research"],
    },
    {
      id: 2,
      title: "Cybersecurity Specialist",
      issuer: "MIT",
      issuedDate: "2025-11-15",
      expiryDate: "2027-11-15",
      blockchainHash: "0x8b4e6d3f2a1c9e7d5b3a2f1e9c8d7b6a",
      credentialUrl: "https://credence.io/verify/0x8b4e6d3f2a1c9e7d5b3a2f1e9c8d7b6a",
      status: "verified",
      skills: ["Network Security", "Penetration Testing", "Threat Analysis"],
    },
  ];

  const handleShare = (credential: any) => {
    const link = `${window.location.origin}/verify/${credential.blockchainHash}`;
    setShareLink(link);
    navigator.clipboard.writeText(link);
    alert("Credential link copied to clipboard!");
  };

  const handleDownload = (credential: any) => {
    // In a real app, this would generate a PDF certificate
    alert(`Downloading certificate for ${credential.title}...`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 py-8">
        <div className="container">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Your Credentials</h1>
          <p className="text-lg text-gray-600">Blockchain-verified credentials recognized globally</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container py-12">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Credentials</p>
                <p className="text-3xl font-bold text-gray-900">{credentials.length}</p>
              </div>
              <Award className="w-8 h-8 text-blue-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Verified Credentials</p>
                <p className="text-3xl font-bold text-gray-900">{credentials.filter(c => c.status === "verified").length}</p>
              </div>
              <CheckCircle2 className="w-8 h-8 text-green-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Skills Demonstrated</p>
                <p className="text-3xl font-bold text-gray-900">{credentials.reduce((sum, c) => sum + c.skills.length, 0)}</p>
              </div>
              <Award className="w-8 h-8 text-teal-600" />
            </div>
          </div>
        </div>

        {/* Credentials Grid */}
        <div className="space-y-6">
          {credentials.map((credential) => (
            <div key={credential.id} className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-2 bg-gradient-to-r from-blue-600 to-teal-500" />
              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <Award className="w-6 h-6 text-blue-600" />
                      <h3 className="text-2xl font-bold text-gray-900">{credential.title}</h3>
                    </div>
                    <p className="text-gray-600 mb-4">Issued by <strong>{credential.issuer}</strong></p>
                    
                    {/* Dates */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div>
                        <p className="text-sm text-gray-600">Issued Date</p>
                        <p className="font-semibold text-gray-900">{new Date(credential.issuedDate).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Expiry Date</p>
                        <p className="font-semibold text-gray-900">{new Date(credential.expiryDate).toLocaleDateString()}</p>
                      </div>
                    </div>

                    {/* Skills */}
                    <div className="mb-6">
                      <p className="text-sm text-gray-600 mb-2">Skills Demonstrated</p>
                      <div className="flex flex-wrap gap-2">
                        {credential.skills.map((skill, i) => (
                          <span key={i} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Blockchain Verification */}
                    <div className="bg-gray-50 rounded-lg p-4 mb-6">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                        <p className="font-semibold text-gray-900">Blockchain Verified</p>
                      </div>
                      <p className="text-xs text-gray-600 break-all font-mono">
                        Hash: {credential.blockchainHash}
                      </p>
                      <a 
                        href={credential.credentialUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-xs text-blue-600 hover:underline flex items-center gap-1 mt-2"
                      >
                        View on Blockchain <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>

                  {/* Status Badge */}
                  <div className="ml-6">
                    <span className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-full font-semibold">
                      <CheckCircle2 className="w-5 h-5" />
                      Verified
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 border-t border-gray-200 pt-6">
                  <Button 
                    variant="outline" 
                    className="flex-1 flex items-center justify-center gap-2"
                    onClick={() => handleShare(credential)}
                  >
                    <Share2 className="w-4 h-4" />
                    Share Credential
                  </Button>
                  <Button 
                    variant="outline"
                    className="flex-1 flex items-center justify-center gap-2"
                    onClick={() => handleDownload(credential)}
                  >
                    <Download className="w-4 h-4" />
                    Download Certificate
                  </Button>
                  <Button className="flex-1 bg-blue-600 hover:bg-blue-700">
                    View Details
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Verification Section */}
        <div className="mt-16 bg-white rounded-lg border border-gray-200 p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Verify a Credential</h2>
          <p className="text-gray-600 mb-6">Employers and institutions can verify credentials using the blockchain hash or verification link.</p>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Blockchain Hash or Verification Link</label>
              <input
                type="text"
                placeholder="0x7a3f5c2e8d9b1a4f6c3e2d1b9a8f7e6d or https://credence.io/verify/..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700">Verify Credential</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
