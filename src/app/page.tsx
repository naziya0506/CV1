import Link from "next/link";
import { FileText, Sparkles, Clock, Target, ArrowRight } from "lucide-react";
import { SignInButton, SignUpButton, SignedIn, SignedOut } from "@clerk/nextjs";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <header className="px-4 lg:px-6 h-16 flex items-center border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <Link className="flex items-center justify-center space-x-2" href="/">
          <div className="bg-indigo-600 p-1.5 rounded-lg">
            <FileText className="h-6 w-6 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight font-outfit">CoverLetterGen</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6 items-center">
          <Link className="text-sm font-medium hover:text-indigo-600 transition-colors" href="#features">
            Features
          </Link>
          <SignedOut>
            <SignInButton mode="modal">
              <button className="text-sm font-medium hover:text-indigo-600 transition-colors">Sign In</button>
            </SignInButton>
            <SignUpButton mode="modal">
              <button className="bg-indigo-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-indigo-700 transition-all shadow-sm shadow-indigo-200">
                Get Started
              </button>
            </SignUpButton>
          </SignedOut>
          <SignedIn>
            <Link href="/dashboard">
              <button className="bg-indigo-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-indigo-700 transition-all shadow-sm shadow-indigo-200">
                Dashboard
              </button>
            </Link>
          </SignedIn>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-50 via-white to-white">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center space-y-8 text-center">
              <div className="space-y-4">
                <div className="inline-flex items-center rounded-full border border-indigo-100 bg-indigo-50/50 px-3 py-1 text-sm font-medium text-indigo-600 mb-4 animate-fade-in">
                  <Sparkles className="mr-2 h-4 w-4" />
                  <span>AI-Powered Career Success</span>
                </div>
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl font-outfit bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600 animate-gradient-x">
                  Land Your Dream Job <br /> with AI-Tailored Cover Letters
                </h1>
                <p className="mx-auto max-w-[700px] text-slate-500 md:text-xl/relaxed lg:text-2xl/relaxed">
                  Stop spending hours writing cover letters. Generate professional, ATS-friendly, and job-specific letters in seconds.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <SignedOut>
                  <SignUpButton mode="modal">
                    <button className="group relative bg-indigo-600 text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 flex items-center gap-2">
                      Start Generating Free
                      <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </SignUpButton>
                </SignedOut>
                <SignedIn>
                  <Link href="/dashboard">
                    <button className="group relative bg-indigo-600 text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 flex items-center gap-2">
                      Go to Dashboard
                      <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </Link>
                </SignedIn>
                <button className="bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-xl text-lg font-bold hover:bg-slate-50 transition-all">
                  View Examples
                </button>
              </div>

              {/* Trust Badge / Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 md:pt-24 w-full max-w-4xl opacity-70">
                <div className="flex flex-col items-center">
                  <span className="text-3xl font-bold font-outfit text-indigo-600">10k+</span>
                  <span className="text-sm text-slate-500 uppercase tracking-wider font-semibold">Letters Sent</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-3xl font-bold font-outfit text-indigo-600">98%</span>
                  <span className="text-sm text-slate-500 uppercase tracking-wider font-semibold">Job Match</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-3xl font-bold font-outfit text-indigo-600">30s</span>
                  <span className="text-sm text-slate-500 uppercase tracking-wider font-semibold">Time Saved</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-3xl font-bold font-outfit text-indigo-600">4.9/5</span>
                  <span className="text-sm text-slate-500 uppercase tracking-wider font-semibold">User Rating</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="w-full py-24 bg-white">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-5xl font-outfit mb-4 text-slate-900">
                Write Better, Faster, Smarter
              </h2>
              <p className="text-slate-500 text-lg max-w-2xl mx-auto">
                Our AI analyzes job descriptions and your resume to highlight the perfect skills every time.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="bg-indigo-100 p-4 rounded-2xl mb-6">
                  <Sparkles className="h-8 w-8 text-indigo-600" />
                </div>
                <h3 className="text-xl font-bold mb-3 font-outfit">AI Precision</h3>
                <p className="text-slate-500">
                  Leveraging GPT-4o technology to extract key requirements and map them to your unique strengths.
                </p>
              </div>
              <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="bg-violet-100 p-4 rounded-2xl mb-6">
                  <Clock className="h-8 w-8 text-violet-600" />
                </div>
                <h3 className="text-xl font-bold mb-3 font-outfit">Saves Hours</h3>
                <p className="text-slate-500">
                  Generate a perfectly tailored letter in less than 30 seconds. Focus on interview prep instead.
                </p>
              </div>
              <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="bg-emerald-100 p-4 rounded-2xl mb-6">
                  <Target className="h-8 w-8 text-emerald-600" />
                </div>
                <h3 className="text-xl font-bold mb-3 font-outfit">ATS-Friendly</h3>
                <p className="text-slate-500">
                  Structured to pass through Applicant Tracking Systems by naturally incorporating relevant keywords.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t bg-slate-50 py-12">
        <div className="container px-4 md:px-6 mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center space-x-2">
            <div className="bg-indigo-600 p-1 rounded-lg">
              <FileText className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-lg font-outfit">CoverLetterGen</span>
          </div>
          <p className="text-sm text-slate-500">
            © 2026 CoverLetterGen AI. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link className="text-sm text-slate-500 hover:text-indigo-600" href="#">Privacy Policy</Link>
            <Link className="text-sm text-slate-500 hover:text-indigo-600" href="#">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
