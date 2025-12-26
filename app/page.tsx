import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Header } from "@/components/Header";
import {
  Mic,
  FileText,
  Zap,
  Clock,
  Shield,
  TrendingUp,
  CheckCircle2,
  Sparkles
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white py-20 md:py-32">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-900 text-sm font-medium">
                <Sparkles className="h-4 w-4" />
                AI-Powered Documentation
              </div>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                Transform Your Ophthalmology Practice with{" "}
                <span className="text-primary">AI Documentation</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-xl">
                Save hours daily with real-time voice transcription and automated SOAP note generation.
                Focus on patients, not paperwork.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="#demo">
                  <Button size="xl" className="w-full sm:w-auto">
                    Schedule a Demo
                  </Button>
                </Link>
                <Link href="#how-it-works">
                  <Button size="xl" variant="outline" className="w-full sm:w-auto">
                    See How It Works
                  </Button>
                </Link>
              </div>
              <div className="flex items-center gap-8 pt-4">
                <div>
                  <div className="text-3xl font-bold text-primary">90%</div>
                  <div className="text-sm text-muted-foreground">Time Saved</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">100%</div>
                  <div className="text-sm text-muted-foreground">HIPAA Compliant</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">4.9★</div>
                  <div className="text-sm text-muted-foreground">User Rating</div>
                </div>
              </div>
            </div>
            <div className="relative h-[400px] lg:h-[600px] rounded-2xl overflow-hidden shadow-2xl border bg-gradient-to-br from-blue-50 to-purple-50">
              {/* TODO: Replace with actual screenshot */}
              {/* Save screenshot as /public/screenshots/dashboard.png (1200x800px recommended) */}
              {/* Then uncomment and use: */}
              {/* <Image src="/screenshots/dashboard.png" alt="OphVox Dashboard" fill className="object-cover" /> */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-muted-foreground p-8">
                <div className="text-6xl">📊</div>
                <div className="text-center">
                  <div className="font-semibold text-lg mb-2">Dashboard Screenshot</div>
                  <div className="text-sm max-w-md">
                    Add your OphVox dashboard screenshot here
                    <br />
                    <span className="text-xs opacity-70">/public/screenshots/dashboard.png</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 md:py-32 bg-white">
        <div className="container">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-5xl font-bold">
              Everything You Need for Efficient Documentation
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Built specifically for ophthalmology practices with AI-powered automation
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-2 hover:border-primary transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                  <Mic className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle>Real-Time Transcription</CardTitle>
                <CardDescription>
                  Powered by Azure Speech Services, capture every word during patient examinations with medical-grade accuracy.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-purple-100 flex items-center justify-center mb-4">
                  <FileText className="h-6 w-6 text-purple-600" />
                </div>
                <CardTitle>AI-Generated SOAP Notes</CardTitle>
                <CardDescription>
                  GPT-4 automatically generates comprehensive SOAP notes using your practice's templates and terminology.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center mb-4">
                  <Zap className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle>Live Patient Data Integration</CardTitle>
                <CardDescription>
                  Seamlessly pulls live patient demographics, appointments, and schedules from Promptly and other platforms. No duplicate data entry required.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-orange-100 flex items-center justify-center mb-4">
                  <Clock className="h-6 w-6 text-orange-600" />
                </div>
                <CardTitle>QuickPlans Templates</CardTitle>
                <CardDescription>
                  Pre-built documentation templates for common ophthalmology diagnoses with ICD-10 codes and exam plans.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-red-100 flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-red-600" />
                </div>
                <CardTitle>HIPAA Compliant</CardTitle>
                <CardDescription>
                  Enterprise-grade security with audit logging, role-based access control, and 7-year data retention.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-indigo-100 flex items-center justify-center mb-4">
                  <TrendingUp className="h-6 w-6 text-indigo-600" />
                </div>
                <CardTitle>Patient Education</CardTitle>
                <CardDescription>
                  Automatically generate patient-friendly educational materials from clinical notes at 8th-grade reading level.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 md:py-32 bg-gradient-to-b from-gray-50 to-white">
        <div className="container">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-5xl font-bold">
              Simple Workflow, Powerful Results
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Four easy steps to transform your documentation process
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Record",
                description: "Start recording during patient examination with a single click"
              },
              {
                step: "02",
                title: "Transcribe",
                description: "AI transcribes your conversation in real-time with medical accuracy"
              },
              {
                step: "03",
                title: "Generate",
                description: "GPT-4 creates a complete SOAP note using your practice templates"
              },
              {
                step: "04",
                title: "Review & Sign",
                description: "Review, edit if needed, and sign with your secure PIN"
              }
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="text-6xl font-bold text-primary/10 mb-4">{item.step}</div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 md:py-32 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h2 className="text-3xl md:text-5xl font-bold">
                Reclaim Your Time, Improve Patient Care
              </h2>
              <div className="space-y-4">
                {[
                  "Save 2-3 hours per day on documentation",
                  "Eliminate after-hours charting",
                  "Improve note quality and consistency",
                  "Reduce burnout and cognitive load",
                  "Spend more time with patients",
                  "Increase practice efficiency and revenue"
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-lg">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl border bg-gradient-to-br from-green-50 to-blue-50">
              {/* TODO: Replace with recording screen screenshot */}
              {/* Save screenshot as /public/screenshots/recording.png (1200x800px recommended) */}
              {/* Then uncomment and use: */}
              {/* <Image src="/screenshots/recording.png" alt="OphVox Recording Screen" fill className="object-cover" /> */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-muted-foreground p-8">
                <div className="text-6xl">🎙️</div>
                <div className="text-center">
                  <div className="font-semibold text-lg mb-2">Recording Screen Screenshot</div>
                  <div className="text-sm max-w-md">
                    Add your OphVox recording interface screenshot here
                    <br />
                    <span className="text-xs opacity-70">/public/screenshots/recording.png</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="demo" className="py-20 md:py-32 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-3xl md:text-5xl font-bold">
              Ready to Transform Your Practice?
            </h2>
            <p className="text-xl opacity-90">
              Join leading ophthalmology practices using OphVox to save time and improve patient care.
              Schedule a personalized demo today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="mailto:demo@ophvox.com?subject=Demo Request">
                <Button size="xl" variant="secondary" className="w-full sm:w-auto">
                  Schedule Demo
                </Button>
              </Link>
              <Link href="tel:+1234567890">
                <Button size="xl" variant="outline" className="w-full sm:w-auto bg-transparent text-white border-white hover:bg-white/10">
                  Call Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <Image
                src="/logo-full.png"
                alt="OphVox"
                width={400}
                height={120}
                className="h-24 w-auto brightness-0 invert"
              />
              <p className="text-sm">
                AI-powered documentation for ophthalmology practices.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-2 text-sm list-none">
                <li><Link href="#features" className="hover:text-white transition-colors">Features</Link></li>
                <li><Link href="#how-it-works" className="hover:text-white transition-colors">How It Works</Link></li>
                <li><Link href="#benefits" className="hover:text-white transition-colors">Benefits</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm list-none">
                <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
                <li><Link href="https://premnetgroup.com" className="hover:text-white transition-colors">PremNet Group</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm list-none">
                <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
                <li><Link href="/hipaa" className="hover:text-white transition-colors">HIPAA Compliance</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-sm text-center">
            <p>&copy; {new Date().getFullYear()} OphVox. Powered by PremNet Group. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
