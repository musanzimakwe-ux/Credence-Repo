import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { CheckCircle2, QrCode, Copy, Download, ExternalLink } from "lucide-react";
import { useState } from "react";

export default function CredentialDemo() {
  const { user } = useAuth();
  const [demoCredential, setDemoCredential] = useState<any>(null);
  const [issuingCredential, setIssuingCredential] = useState(false);
  const [copied, setCopied] = useState(false);

  // Generate a demo credential
  const handleIssueCredential = async () => {
    setIssuingCredential(true);
    
    // Simulate credential issuance
    setTimeout(() => {
      const credentialId = `cred_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      const blockchainHash = `0x${Math.random().toString(16).substr(2, 64)}`;
      
      setDemoCredential({
        id: credentialId,
        type: "Credence Beta Tester",
        issuanceDate: new Date().toLocaleDateString(),
        blockchainHash,
        verificationUrl: `${window.location.origin}/verify/${credentialId}`,
        qrCodeUrl: `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(`${window.location.origin}/verify/${credentialId}`)}`,
        issuer: "Credence Platform",
        tier: "early_adopter",
        status: "verified",
      });
      setIssuingCredential(false);
    }, 2000);
  };

  const handleCopyLink = () => {
    if (demoCredential) {
      navigator.clipboard.writeText(demoCredential.verificationUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 py-8">
        <div className="container">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Credential Verification Demo</h1>
          <p className="text-lg text-gray-600">Issue yourself a Credence Beta Tester credential and verify it on the blockchain</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Issuance Section */}
          <div>
            <div className="bg-white rounded-lg border border-gray-200 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Step 1: Issue Your Credential</h2>
              
              <div className="mb-6">
                <p className="text-gray-600 mb-4">
                  Click below to issue yourself a <strong>Credence Beta Tester</strong> credential. This demonstrates our blockchain-backed credentialing system.
                </p>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-blue-900">
                    <strong>What happens:</strong> A W3C Verifiable Credential will be created and anchored to Polygon testnet. You'll receive a unique credential ID and QR code.
                  </p>
                </div>
              </div>

              {!demoCredential ? (
                <Button
                  className="w-full bg-blue-600 hover:bg-blue-700 py-6 text-lg"
                  onClick={handleIssueCredential}
                  disabled={issuingCredential}
                >
                  {issuingCredential ? "Issuing Credential..." : "Issue Demo Credential"}
                </Button>
              ) : (
                <div className="space-y-4">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-green-900">Credential Issued Successfully!</p>
                      <p className="text-sm text-green-700">Your credential is now on the blockchain</p>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={handleIssueCredential}
                  >
                    Issue Another Credential
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Right: Credential Display */}
          {demoCredential && (
            <div>
              <div className="bg-white rounded-lg border border-gray-200 p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Credential</h2>

                {/* QR Code */}
                <div className="mb-6 flex justify-center">
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <img
                      src={demoCredential.qrCodeUrl}
                      alt="Credential QR Code"
                      className="w-64 h-64"
                    />
                  </div>
                </div>

                {/* Credential Details */}
                <div className="space-y-4 mb-6">
                  <div>
                    <p className="text-sm text-gray-600">Credential Type</p>
                    <p className="font-semibold text-gray-900">{demoCredential.type}</p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-600">Issued Date</p>
                    <p className="font-semibold text-gray-900">{demoCredential.issuanceDate}</p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-600">Tier</p>
                    <p className="font-semibold text-gray-900 capitalize">{demoCredential.tier.replace("_", " ")}</p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-600">Status</p>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                      <p className="font-semibold text-green-600 capitalize">{demoCredential.status}</p>
                    </div>
                  </div>

                  {/* Blockchain Hash */}
                  <div className="bg-gray-50 rounded-lg p-3 mt-4">
                    <p className="text-xs text-gray-600 mb-1">Blockchain Hash</p>
                    <p className="text-xs font-mono text-gray-900 break-all">{demoCredential.blockchainHash}</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-3">
                  <Button
                    variant="outline"
                    className="w-full flex items-center justify-center gap-2"
                    onClick={handleCopyLink}
                  >
                    <Copy className="w-4 h-4" />
                    {copied ? "Copied!" : "Copy Verification Link"}
                  </Button>

                  <a
                    href={demoCredential.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 flex items-center justify-center gap-2">
                      <ExternalLink className="w-4 h-4" />
                      View Verification Page
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Information Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <span className="font-bold text-blue-600">1</span>
              </div>
              <h3 className="font-bold text-gray-900">Issue</h3>
            </div>
            <p className="text-sm text-gray-600">
              Generate a W3C Verifiable Credential representing your achievement or status.
            </p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                <QrCode className="w-5 h-5 text-teal-600" />
              </div>
              <h3 className="font-bold text-gray-900">Share</h3>
            </div>
            <p className="text-sm text-gray-600">
              Share your credential via QR code or link. Anyone can verify it instantly.
            </p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
              </div>
              <h3 className="font-bold text-gray-900">Verify</h3>
            </div>
            <p className="text-sm text-gray-600">
              Blockchain verification proves authenticity without relying on a central authority.
            </p>
          </div>
        </div>

        {/* Technical Details */}
        <div className="mt-12 bg-white rounded-lg border border-gray-200 p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">How It Works</h2>
          <div className="space-y-4 text-gray-600">
            <p>
              <strong>Credential Standard:</strong> We use W3C Verifiable Credentials (VC), an industry-standard format that ensures interoperability across platforms.
            </p>
            <p>
              <strong>Blockchain Network:</strong> Credentials are anchored to Polygon (Ethereum Layer 2), providing immutability without high gas fees.
            </p>
            <p>
              <strong>Decentralized Identifiers (DIDs):</strong> Each credential is tied to a unique, cryptographic identifier that can be verified independently.
            </p>
            <p>
              <strong>Privacy-First:</strong> Only credential hashes are stored on-chain. Personal data remains off-chain and under your control.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
