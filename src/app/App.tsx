import { Play, Check, MessageCircle, BarChart3, Award, Bell, X } from 'lucide-react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import TrainlyLogo from '../imports/logo.png';
import DemoVideo from '../imports/Video2.mp4';
import { useRef, useState } from 'react';

export default function App() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayVideo = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <div className="size-full bg-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={TrainlyLogo} alt="Trainly" className="h-12" />
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#how-it-works" className="text-sm font-semibold text-gray-700 hover:text-[#3DDC6E] transition">How It Works</a>
            <a href="#features" className="text-sm font-semibold text-gray-700 hover:text-[#3DDC6E] transition">Features</a>
            <a href="#courses" className="text-sm font-semibold text-gray-700 hover:text-[#3DDC6E] transition">Courses</a>
            <a href="#pricing" className="text-sm font-semibold text-gray-700 hover:text-[#3DDC6E] transition">Pricing</a>
          </div>
          <button className="bg-[#3DDC6E] text-white px-6 py-2.5 rounded-lg font-bold text-sm hover:bg-[#2BC55E] transition">
            Book a Demo
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-black text-[#0B1F3A] leading-tight mb-6">
              Compliance Training, Delivered Where Your Team Already Is.
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Trainly sends OSHA and ISO-required courses directly through WhatsApp — no new logins, no platforms, no excuses.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-[#3DDC6E] text-white px-8 py-4 rounded-lg font-bold text-base hover:bg-[#2BC55E] transition">
                Book a Demo
              </button>
              <button className="border-2 border-[#0B1F3A] text-[#0B1F3A] px-8 py-4 rounded-lg font-bold text-base hover:bg-[#0B1F3A] hover:text-white transition">
                See How It Works
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="bg-white rounded-3xl shadow-2xl p-6 max-w-md mx-auto">
              <div className="bg-[#075E54] text-white px-4 py-3 rounded-t-2xl flex items-center gap-3 -mx-6 -mt-6 mb-4">
                <div className="w-10 h-10 bg-[#3DDC6E] rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">T</span>
                </div>
                <span className="font-semibold">Trainly Safety Course</span>
              </div>
              <div className="space-y-3">
                <div className="bg-white rounded-2xl rounded-tl-none shadow-sm p-4 max-w-[85%]">
                  <p className="text-sm text-gray-800">Hi Alex! You've been assigned: <strong>Workplace Hazard Awareness</strong></p>
                  <p className="text-xs text-gray-500 mt-1">9:42 AM</p>
                </div>
                <div className="bg-white rounded-2xl rounded-tl-none shadow-sm p-4 max-w-[85%]">
                  <p className="text-sm text-gray-800 mb-3">What is the first step when you identify a hazard?</p>
                  <div className="space-y-2">
                    <button className="w-full bg-gray-100 hover:bg-gray-200 rounded-lg p-3 text-left text-sm transition">
                      A) Ignore it if it seems minor
                    </button>
                    <button className="w-full bg-[#3DDC6E] text-white rounded-lg p-3 text-left text-sm flex items-center justify-between">
                      B) Report it immediately
                      <Check className="w-5 h-5" />
                    </button>
                    <button className="w-full bg-gray-100 hover:bg-gray-200 rounded-lg p-3 text-left text-sm transition">
                      C) Wait for your supervisor
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">9:43 AM</p>
                </div>
                <div className="bg-[#E1FFC7] rounded-2xl rounded-tr-none shadow-sm p-4 max-w-[75%] ml-auto">
                  <p className="text-sm text-gray-800">B</p>
                  <div className="flex items-center justify-end gap-1 mt-1">
                    <p className="text-xs text-gray-500">9:43 AM</p>
                    <Check className="w-4 h-4 text-[#3DDC6E]" />
                    <Check className="w-4 h-4 text-[#3DDC6E] -ml-2" />
                  </div>
                </div>
                <div className="bg-white rounded-2xl rounded-tl-none shadow-sm p-4 max-w-[85%]">
                  <p className="text-sm text-gray-800">✅ Correct! Great job, Alex.</p>
                  <p className="text-xs text-gray-500 mt-1">9:43 AM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explainer Video Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-black text-[#0B1F3A] mb-4">
            See Trainly in action — 2 minutes.
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Watch how an employee goes from assignment to certified in one WhatsApp conversation.
          </p>
          <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-[#0B1F3A] to-[#1a3a5f]">
            <video
              ref={videoRef}
              controls
              className="w-full h-full object-cover"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
            >
              <source src={DemoVideo} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            {!isPlaying && (
              <div
                className="absolute inset-0 flex items-center justify-center cursor-pointer group"
                onClick={handlePlayVideo}
              >
                <div className="w-28 h-28 bg-[#3DDC6E] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-2xl">
                  <Play className="w-14 h-14 text-white fill-white ml-2" strokeWidth={2} />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* The Problem Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-black text-[#0B1F3A] text-center mb-16">
            Why traditional LMS platforms fail
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">📉</span>
              </div>
              <h3 className="text-xl font-black text-[#0B1F3A] mb-3">LMS platforms fail</h3>
              <p className="text-gray-600">
                Employees ignore portals they don't use daily. Dropout rates are high.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🔐</span>
              </div>
              <h3 className="text-xl font-black text-[#0B1F3A] mb-3">Friction kills completion</h3>
              <p className="text-gray-600">
                New logins, new interfaces, new habits. Training loses to daily workflow.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">📋</span>
              </div>
              <h3 className="text-xl font-black text-[#0B1F3A] mb-3">No audit trail</h3>
              <p className="text-gray-600">
                When regulators ask, companies can't prove who was trained and when.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 px-6 bg-[#0B1F3A]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-black text-white text-center mb-16">
            How It Works
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 h-full border border-white/20">
                <div className="w-12 h-12 bg-[#3DDC6E] rounded-full flex items-center justify-center mb-4 font-black text-white text-xl">
                  1
                </div>
                <h3 className="text-xl font-black text-white mb-3">Upload & Assign</h3>
                <p className="text-gray-300 text-sm">
                  Admin uploads employees and assigns courses from the dashboard
                </p>
              </div>
              <div className="hidden md:block absolute top-12 -right-4 w-8 h-0.5 bg-[#3DDC6E]"></div>
            </div>
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 h-full border border-white/20">
                <div className="w-12 h-12 bg-[#3DDC6E] rounded-full flex items-center justify-center mb-4 font-black text-white text-xl">
                  2
                </div>
                <h3 className="text-xl font-black text-white mb-3">Employee Receives</h3>
                <p className="text-gray-300 text-sm">
                  Employee receives a WhatsApp message and confirms enrollment
                </p>
              </div>
              <div className="hidden md:block absolute top-12 -right-4 w-8 h-0.5 bg-[#3DDC6E]"></div>
            </div>
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 h-full border border-white/20">
                <div className="w-12 h-12 bg-[#3DDC6E] rounded-full flex items-center justify-center mb-4 font-black text-white text-xl">
                  3
                </div>
                <h3 className="text-xl font-black text-white mb-3">Complete Lessons</h3>
                <p className="text-gray-300 text-sm">
                  Completes ~5 min lessons and inline quizzes at their own pace
                </p>
              </div>
              <div className="hidden md:block absolute top-12 -right-4 w-8 h-0.5 bg-[#3DDC6E]"></div>
            </div>
            <div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 h-full border border-white/20">
                <div className="w-12 h-12 bg-[#3DDC6E] rounded-full flex items-center justify-center mb-4 font-black text-white text-xl">
                  4
                </div>
                <h3 className="text-xl font-black text-white mb-3">Certified Instantly</h3>
                <p className="text-gray-300 text-sm">
                  Receives a co-issued PDF certificate instantly via WhatsApp
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section id="features" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-black text-[#0B1F3A] text-center mb-16">
            Built for compliance teams who need results
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-gradient-to-br from-[#3DDC6E]/10 to-[#3DDC6E]/5 rounded-2xl p-6 border-2 border-[#3DDC6E]/20">
              <MessageCircle className="w-12 h-12 text-[#3DDC6E] mb-4" strokeWidth={2} />
              <h3 className="text-xl font-black text-[#0B1F3A] mb-3">WhatsApp-native</h3>
              <p className="text-gray-600 text-sm">
                No app downloads, no new platforms.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-50/50 rounded-2xl p-6 border-2 border-blue-100">
              <BarChart3 className="w-12 h-12 text-blue-600 mb-4" strokeWidth={2} />
              <h3 className="text-xl font-black text-[#0B1F3A] mb-3">Real-time dashboard</h3>
              <p className="text-gray-600 text-sm">
                Progress, scores, completion and time per employee.
              </p>
            </div>
            <div className="bg-gradient-to-br from-amber-50 to-amber-50/50 rounded-2xl p-6 border-2 border-amber-100">
              <Award className="w-12 h-12 text-amber-600 mb-4" strokeWidth={2} />
              <h3 className="text-xl font-black text-[#0B1F3A] mb-3">Co-issued certificates</h3>
              <p className="text-gray-600 text-sm">
                PDF with QR verification, OSHA/ISO aligned. Audit-ready.
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-50/50 rounded-2xl p-6 border-2 border-purple-100">
              <Bell className="w-12 h-12 text-purple-600 mb-4" strokeWidth={2} />
              <h3 className="text-xl font-black text-[#0B1F3A] mb-3">Smart alerts</h3>
              <p className="text-gray-600 text-sm">
                Auto reminders after inactivity. Admin notified on escalation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-16 px-6 bg-[#0B1F3A]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12 text-center">
          <div>
            <div className="text-5xl font-black text-[#3DDC6E] mb-2">~5 min</div>
            <p className="text-gray-300 text-lg">per lesson</p>
          </div>
          <div>
            <div className="text-5xl font-black text-[#3DDC6E] mb-2">3×</div>
            <p className="text-gray-300 text-lg">higher completion vs traditional LMS</p>
          </div>
          <div>
            <div className="text-5xl font-black text-[#3DDC6E] mb-2">100%</div>
            <p className="text-gray-300 text-lg">audit-ready documentation</p>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-black text-[#0B1F3A] text-center mb-4">
            Not another LMS. A compliance system.
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">See the difference</p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-4 px-6 font-black text-[#0B1F3A]">Feature</th>
                  <th className="text-center py-4 px-6 font-black text-gray-600">Traditional LMS</th>
                  <th className="text-center py-4 px-6 font-black text-[#3DDC6E] bg-[#3DDC6E]/5 rounded-t-xl">Trainly</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="py-4 px-6 font-semibold text-gray-800">Delivery channel</td>
                  <td className="py-4 px-6 text-center text-gray-600 text-sm">External portal (new login required)</td>
                  <td className="py-4 px-6 text-center bg-[#3DDC6E]/5 font-semibold text-[#0B1F3A] text-sm">WhatsApp — already on their phone</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-4 px-6 font-semibold text-gray-800">Employee action required</td>
                  <td className="py-4 px-6 text-center text-gray-600 text-sm">Must remember to log in</td>
                  <td className="py-4 px-6 text-center bg-[#3DDC6E]/5 font-semibold text-[#0B1F3A] text-sm">Course arrives proactively</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-4 px-6 font-semibold text-gray-800">Completion rates</td>
                  <td className="py-4 px-6 text-center text-gray-600 text-sm">High dropout</td>
                  <td className="py-4 px-6 text-center bg-[#3DDC6E]/5 font-semibold text-[#0B1F3A] text-sm">Drastically higher</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-4 px-6 font-semibold text-gray-800">Progress tracking</td>
                  <td className="py-4 px-6 text-center text-gray-600 text-sm">Generic reports</td>
                  <td className="py-4 px-6 text-center bg-[#3DDC6E]/5 font-semibold text-[#0B1F3A] text-sm">Per-employee, timestamped, audit-ready</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-4 px-6 font-semibold text-gray-800">Certificates</td>
                  <td className="py-4 px-6 text-center text-gray-600 text-sm">Issued at end only</td>
                  <td className="py-4 px-6 text-center bg-[#3DDC6E]/5 font-semibold text-[#0B1F3A] text-sm">Co-issued PDF, QR-verifiable, sent via WhatsApp</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-4 px-6 font-semibold text-gray-800">Alerts</td>
                  <td className="py-4 px-6 text-center text-gray-600 text-sm">None or manual</td>
                  <td className="py-4 px-6 text-center bg-[#3DDC6E]/5 font-semibold text-[#0B1F3A] text-sm">Automatic — inactivity, failures, deadlines</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-4 px-6 font-semibold text-gray-800">Retry attempts</td>
                  <td className="py-4 px-6 text-center text-gray-600 text-sm">Fixed by system</td>
                  <td className="py-4 px-6 text-center bg-[#3DDC6E]/5 font-semibold text-[#0B1F3A] text-sm">Configured per company</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-semibold text-gray-800">Focus</td>
                  <td className="py-4 px-6 text-center text-gray-600 text-sm">Content delivery</td>
                  <td className="py-4 px-6 text-center bg-[#3DDC6E]/5 font-semibold text-[#0B1F3A] text-sm rounded-b-xl">Compliance outcome</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Course Catalog */}
      <section id="courses" className="py-20 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-black text-[#0B1F3A] mb-4">
            Built by domain experts. Ready for your industry.
          </h2>
          <p className="text-lg text-gray-600 mb-12">
            OSHA-aligned and ISO-compliant courses, delivered via WhatsApp
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-white border-2 border-[#3DDC6E] rounded-full px-6 py-3 font-bold text-[#0B1F3A] hover:bg-[#3DDC6E] hover:text-white transition cursor-pointer">
              Workplace Safety (OSHA)
            </div>
            <div className="bg-white border-2 border-blue-300 rounded-full px-6 py-3 font-bold text-[#0B1F3A] hover:bg-blue-500 hover:text-white transition cursor-pointer">
              Hazard Communication
            </div>
            <div className="bg-white border-2 border-purple-300 rounded-full px-6 py-3 font-bold text-[#0B1F3A] hover:bg-purple-500 hover:text-white transition cursor-pointer">
              Emergency Protocols
            </div>
            <div className="bg-white border-2 border-orange-300 rounded-full px-6 py-3 font-bold text-[#0B1F3A] hover:bg-orange-500 hover:text-white transition cursor-pointer">
              Corporate Ethics
            </div>
            <div className="bg-white border-2 border-teal-300 rounded-full px-6 py-3 font-bold text-[#0B1F3A] hover:bg-teal-500 hover:text-white transition cursor-pointer">
              ISO Standards
            </div>
            <div className="bg-white border-2 border-red-300 rounded-full px-6 py-3 font-bold text-[#0B1F3A] hover:bg-red-500 hover:text-white transition cursor-pointer">
              Harassment Prevention
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section id="pricing" className="py-20 px-6 bg-[#0B1F3A]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            Ready to close your compliance gap?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            One free demo course. No commitment. See Trainly in action on real WhatsApp.
          </p>
          <button className="bg-[#3DDC6E] text-white px-10 py-5 rounded-lg font-bold text-lg hover:bg-[#2BC55E] transition shadow-xl hover:shadow-2xl">
            Book a Demo
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <div className="flex items-center gap-3 justify-center md:justify-start mb-2">
                <img src={TrainlyLogo} alt="Trainly" className="h-12" />
              </div>
              <p className="text-sm text-gray-600 italic">Where conversations turn into skills.</p>
            </div>
            <div className="flex gap-8">
              <a href="#product" className="text-sm font-semibold text-gray-700 hover:text-[#3DDC6E] transition">Product</a>
              <a href="#pricing" className="text-sm font-semibold text-gray-700 hover:text-[#3DDC6E] transition">Pricing</a>
              <a href="#contact" className="text-sm font-semibold text-gray-700 hover:text-[#3DDC6E] transition">Contact</a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-200 text-center">
            <p className="text-sm text-gray-500">
              Aligned with OSHA regulations and ISO best practices.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
