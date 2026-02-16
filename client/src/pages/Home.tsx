import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Users, Zap, Shield, BarChart3, Globe, Lock, BookOpen, Award, Briefcase, FileText, Settings } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { getLoginUrl } from "@/const";

export default function Home() {
  const { user, isAuthenticated, logout } = useAuth();
  const [, setLocation] = useLocation();
  const [email, setEmail] = useState("");

  // Determine user role for feature access
  const userRole = user?.userType || "guest";
  
  // Feature access based on role
  const features = {
    learner: [
      { icon: BookOpen, title: "Discover Courses", desc: "Browse and enroll in accredited mini-degrees", href: "/courses" },
      { icon: Award, title: "My Credentials", desc: "View earned certificates and blockchain credentials", href: "/credentials" },
      { icon: BarChart3, title: "Learning Dashboard", desc: "Track progress and manage enrollments", href: "/dashboard/learner" },
      { icon: FileText, title: "Degree Enquiries", desc: "Request custom degree aggregations", href: "/enquiries" },
    ],
    creator: [
      { icon: BookOpen, title: "Create Course", desc: "Upload and publish mini-degrees (3-6 months)", href: "/courses/create" },
      { icon: BarChart3, title: "Creator Dashboard", desc: "Track enrollments, revenue, and vetting status", href: "/dashboard/creator" },
      { icon: Award, title: "My Courses", desc: "Manage published courses and accreditation", href: "/courses/my" },
      { icon: Briefcase, title: "Earnings", desc: "View CRD earnings and payment history", href: "/earnings" },
    ],
    institution: [
      { icon: Award, title: "Degree Programs", desc: "Create and manage full-length degrees", href: "/degrees/create" },
      { icon: FileText, title: "Enquiries", desc: "View learner requests and submit proposals", href: "/enquiries/institutional" },
      { icon: BarChart3, title: "Admin Dashboard", desc: "Manage programs and track revenue", href: "/dashboard/institution" },
      { icon: Users, title: "Accreditation Reviews", desc: "Assign and manage peer reviews", href: "/reviews/assign" },
    ],
    reviewer: [
      { icon: FileText, title: "Review Queue", desc: "View assigned courses for peer review", href: "/reviews" },
      { icon: Award, title: "My Reviews", desc: "Track submitted reviews and CRD earnings", href: "/reviews/history" },
      { icon: BarChart3, title: "Reviewer Dashboard", desc: "View reputation score and impact metrics", href: "/dashboard/reviewer" },
      { icon: Briefcase, title: "CRD Earnings", desc: "Monitor compensation from reviews", href: "/earnings/reviewer" },
    ],
    admin: [
      { icon: Settings, title: "Platform Admin", desc: "Manage users, roles, and governance", href: "/admin" },
      { icon: BarChart3, title: "Analytics", desc: "View platform metrics and KPIs", href: "/admin/analytics" },
      { icon: Users, title: "User Management", desc: "Manage accounts and role assignments", href: "/admin/users" },
      { icon: FileText, title: "Compliance", desc: "Track regulatory and accreditation status", href: "/admin/compliance" },
    ],
  };

  const currentFeatures = features[userRole as keyof typeof features] || [];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <img src="/credence-logo.png" alt="Credence" className="h-10 w-auto" />
            <span className="text-lg font-bold text-gray-900">Credence</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#platform" className="text-sm text-gray-600 hover:text-gray-900">Platform</a>
            <a href="#features" className="text-sm text-gray-600 hover:text-gray-900">Features</a>
            <a href="#verticals" className="text-sm text-gray-600 hover:text-gray-900">Verticals</a>
            <a href="#contact" className="text-sm text-gray-600 hover:text-gray-900">Contact</a>
          </div>
          
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <span className="text-sm text-gray-600">{user?.name || user?.email}</span>
                <Button 
                  variant="outline" 
                  onClick={() => logout()}
                  className="text-sm"
                >
                  Logout
                </Button>
              </>
            ) : (
              <Button 
                className="bg-blue-600 hover:bg-blue-700"
                onClick={() => window.location.href = getLoginUrl()}
              >
                Sign In
              </Button>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 bg-gradient-to-br from-blue-50 via-white to-teal-50">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="font-display text-5xl lg:text-6xl leading-tight text-gray-900">
                  The Integrated Knowledge <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500">Trust Platform</span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Credence redefines how knowledge is acquired, verified, communicated, and professionally recognized. A unified ecosystem where every achievement is verifiable, every piece of knowledge is quality-controlled, and every professional connection is built on authenticated expertise.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                {isAuthenticated ? (
                  <>
                    <Button 
                      className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-base"
                      onClick={() => setLocation("/dashboard")}
                    >
                      Go to Dashboard <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                    <Button variant="outline" className="px-8 py-6 text-base border-gray-300">
                      View Roadmap
                    </Button>
                  </>
                ) : (
                  <>
                    <Button 
                      className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-base"
                      onClick={() => window.location.href = getLoginUrl()}
                    >
                      Get Started <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                    <Button variant="outline" className="px-8 py-6 text-base border-gray-300">
                      View Roadmap
                    </Button>
                  </>
                )}
              </div>

              <div className="flex items-center gap-6 pt-4">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-teal-400 border-2 border-white" />
                  ))}
                </div>
                <p className="text-sm text-gray-600">
                  <span className="font-semibold text-gray-900">500+</span> beta testers ready to launch
                </p>
              </div>
            </div>

            {/* Hero Illustration */}
            <div className="relative h-96 lg:h-full flex items-center justify-center">
              <img src="/credence-logo.png" alt="Credence Platform" className="w-full h-auto max-w-sm drop-shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Access Features (if authenticated) */}
      {isAuthenticated && currentFeatures.length > 0 && (
        <section id="features" className="py-20 bg-blue-50">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Your Access Portal</h2>
              <p className="text-lg text-gray-600">
                Everything you need as a {userRole === 'guest' ? 'Credence user' : userRole}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {currentFeatures.map((feature, i) => (
                <button
                  key={i}
                  onClick={() => setLocation(feature.href)}
                  className="bg-white p-6 rounded-xl border border-gray-200 hover:border-blue-500 hover:shadow-lg transition-all text-left group"
                >
                  <feature.icon className="w-8 h-8 text-blue-600 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-600">{feature.desc}</p>
                  <div className="mt-4 text-blue-600 text-sm font-medium">Access →</div>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Problem Statement */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">The Fragmented Knowledge Economy</h2>
            <p className="text-lg text-gray-600">
              Today's knowledge economy is broken. Education, credentials, research, and professional networking operate through disconnected systems, creating inefficiencies, enabling fraud, and limiting opportunity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Users, title: "Fragmented Learning", desc: "Education scattered across platforms" },
              { icon: Lock, title: "Manual Verification", desc: "Slow, fraud-prone credential checks" },
              { icon: Globe, title: "Inaccessible Research", desc: "Knowledge locked behind paywalls" },
              { icon: BarChart3, title: "Talent Mismatch", desc: "Employers can't verify skills" }
            ].map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-xl border border-gray-200 hover:border-blue-300 transition-colors">
                <item.icon className="w-8 h-8 text-blue-600 mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution: Four Pillars */}
      <section id="platform" className="py-20 bg-white">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">The Credence Solution: Four Integrated Pillars</h2>
            <p className="text-lg text-gray-600">
              A unified platform where learning, credentialing, research, and professional networking are seamlessly integrated through blockchain trust and AI intelligence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Learning",
                desc: "Personalized learning pathways from a global marketplace of courses and micro-degrees.",
                icon: Zap,
                color: "from-blue-500 to-blue-600"
              },
              {
                title: "Credentialing",
                desc: "Blockchain-verified credentials that are immutable, portable, and instantly verifiable.",
                icon: Shield,
                color: "from-teal-500 to-teal-600"
              },
              {
                title: "Research",
                desc: "AI-vetted research publishing with transparent peer review and global accessibility.",
                icon: Globe,
                color: "from-green-500 to-green-600"
              },
              {
                title: "Professional Networking",
                desc: "Verified professional profiles with authenticated expertise and direct employer connections.",
                icon: Users,
                color: "from-blue-600 to-teal-500"
              }
            ].map((pillar, i) => (
              <div key={i} className="group relative">
                <div className={`absolute inset-0 bg-gradient-to-br ${pillar.color} rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                <div className="relative bg-white border border-gray-200 rounded-2xl p-8 hover:border-gray-300 transition-colors">
                  <pillar.icon className="w-10 h-10 mb-4 text-blue-600" />
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{pillar.title}</h3>
                  <p className="text-gray-600">{pillar.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* High-Stakes Verticals */}
      <section id="verticals" className="py-20 bg-gray-50">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Focused Market Entry: High-Stakes Verticals</h2>
            <p className="text-lg text-gray-600">
              We're launching in industries where verification is most critical and the value of trust is immediately apparent.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Healthcare",
                value: "Instant verification of medical licenses and certifications",
                metrics: ["License Verification", "Compliance Tracking", "Credentialing"]
              },
              {
                title: "Financial Services",
                value: "Verifiable professional certifications and compliance training",
                metrics: ["Regulatory Compliance", "Professional Certs", "Audit Readiness"]
              },
              {
                title: "Cybersecurity",
                value: "Specialized certifications and ethical hacking credentials",
                metrics: ["Security Clearances", "Technical Training", "Incident Response"]
              },
              {
                title: "Aerospace & Defense",
                value: "Engineering degrees and specialized technical training",
                metrics: ["Engineering Certs", "Safety Standards", "Supply Chain"]
              }
            ].map((vertical, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{vertical.title}</h3>
                <p className="text-gray-600 mb-6">{vertical.value}</p>
                <div className="flex flex-wrap gap-2">
                  {vertical.metrics.map((metric, j) => (
                    <span key={j} className="inline-flex items-center gap-1 px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full">
                      <CheckCircle2 className="w-3 h-3" />
                      {metric}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-blue-600 to-teal-500">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-white mb-6">Join the Knowledge Revolution</h2>
            <p className="text-lg text-blue-100 mb-8">
              Be part of the platform that's transforming how the world learns, verifies, and grows.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="px-6 py-3 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
              <Button className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3">
                Get Early Access
              </Button>
            </div>

            <p className="text-sm text-blue-100">
              Join 500+ beta testers. No spam, just updates on our launch.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img src="/credence-logo.png" alt="Credence" className="h-8 w-auto" />
              </div>
              <p className="text-sm">The Integrated Knowledge Trust Platform</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Learning</a></li>
                <li><a href="#" className="hover:text-white">Credentialing</a></li>
                <li><a href="#" className="hover:text-white">Research</a></li>
                <li><a href="#" className="hover:text-white">Networking</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">About</a></li>
                <li><a href="#" className="hover:text-white">Team</a></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="/privacy" className="hover:text-white">Privacy</a></li>
                <li><a href="/terms" className="hover:text-white">Terms</a></li>
                <li><a href="#" className="hover:text-white">Security</a></li>
                <li><a href="#" className="hover:text-white">Compliance</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2026 Credence. All rights reserved. The Integrated Knowledge Trust Platform.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
