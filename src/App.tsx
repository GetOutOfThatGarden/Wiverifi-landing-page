/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  Wifi, 
  Video, 
  Activity, 
  ShieldCheck, 
  Lock, 
  Globe, 
  AlertCircle, 
  CheckCircle2, 
  TrendingUp, 
  TrendingDown,
  Laptop,
  Store,
  ArrowRight
} from 'lucide-react';

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

export default function App() {
  return (
    <div className="min-h-screen font-sans overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tight text-slate-900">
            <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-slate-900 text-emerald-400">
              <Wifi size={18} strokeWidth={3} />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white animate-pulse"></div>
            </div>
            WiVeriFi
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#problem" className="hover:text-slate-900 transition-colors">The Problem</a>
            <a href="#metrics" className="hover:text-slate-900 transition-colors">Metrics</a>
            <a href="#how-it-works" className="hover:text-slate-900 transition-colors">How It Works</a>
          </div>
          <div className="flex items-center gap-4">
            <button className="hidden md:block text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
              Log In
            </button>
            <button className="bg-slate-900 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-slate-800 transition-colors">
              Get Verified
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-48 md:pb-32 px-6 relative">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-100/40 via-slate-50 to-slate-50"></div>
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold tracking-wide uppercase mb-8 border border-emerald-200">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Live Network Verification
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 mb-6 leading-[1.1]">
              Stop Guessing. <br className="hidden md:block" />
              <span className="text-gradient">Start Working.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              The world's first verified Wi-Fi leaderboard. Live, digitally verified internet speeds and video-call stability scores for cafes and coworking spaces.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-emerald-500 text-white font-semibold shadow-lg shadow-emerald-500/25 hover:bg-emerald-600 hover:scale-105 transition-all flex items-center justify-center gap-2">
                View Da Nang Leaderboard <ArrowRight size={18} />
              </button>
              <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-slate-900 font-semibold shadow-sm border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all">
                Get Your Venue Verified
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* The Problem We Solve */}
      <section id="problem" className="py-24 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4">The Broken Promise of "Good Wi-Fi"</h2>
              <p className="text-slate-600 max-w-2xl mx-auto">Reviews are subjective, outdated, and don't account for peak hours. We're fixing the disconnect between remote workers and venues.</p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-8">
            <FadeIn delay={0.1}>
              <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100 h-full">
                <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mb-6">
                  <Laptop size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">For Remote Workers</h3>
                <p className="text-slate-600 leading-relaxed">
                  You order a $5 coffee, open your laptop, and your Zoom call drops. You waste hours migrating between cafes hoping for a stable connection. Reviews saying "Good Wi-Fi" are outdated, subjective, and don't account for full-capacity days.
                </p>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100 h-full">
                <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-6">
                  <Store size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">For Business Owners</h3>
                <p className="text-slate-600 leading-relaxed">
                  You invest heavily in premium fiber internet, but digital nomads don't know that until they walk in the door. Meanwhile, your seats sit empty during off-peak morning hours because remote workers don't know when your network is at its fastest.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* What is WiVeriFi? */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-400 via-transparent to-transparent"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Continuous, Automated Verification.</h2>
            <p className="text-xl text-slate-300 leading-relaxed mb-12">
              Instead of relying on manual, one-off speed tests that users can easily fake, WiVeriFi sits directly on a venue's router and runs continuous, cryptographically signed diagnostics. We don't just measure raw speed; we measure the exact metrics required for flawless remote work, video conferencing, and secure browsing.
            </p>
            
            <div className="inline-flex items-center gap-4 bg-slate-800/50 rounded-2xl p-4 border border-slate-700 backdrop-blur-sm">
              <div className="flex -space-x-3">
                <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center border-2 border-slate-900"><CheckCircle2 size={18} /></div>
                <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center border-2 border-slate-900"><ShieldCheck size={18} /></div>
                <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center border-2 border-slate-900"><Activity size={18} /></div>
              </div>
              <div className="text-left">
                <div className="text-sm font-bold">Cryptographically Signed</div>
                <div className="text-xs text-slate-400 font-mono">Verifiable on-chain</div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* The Deep Scan (Feature Grid) */}
      <section id="metrics" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4">The Deep Scan</h2>
              <p className="text-slate-600 max-w-2xl">Raw speed does not equal a good Zoom call. Here is exactly what we measure to guarantee a flawless remote work experience.</p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* MOS */}
            <FadeIn delay={0.1}>
              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow h-full">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-6">
                  <Video size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Video-Call Stability (MOS)</h3>
                <div className="font-mono text-sm text-emerald-600 font-bold mb-3 bg-emerald-50 inline-block px-2 py-1 rounded">Score: 1.0 - 5.0</div>
                <p className="text-slate-600 text-sm leading-relaxed">
                  We calculate a live Mean Opinion Score (MOS). It combines latency, jitter, and packet loss into a single grade so you know instantly if your client presentation will lag.
                </p>
              </div>
            </FadeIn>

            {/* Latency */}
            <FadeIn delay={0.2}>
              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow h-full">
                <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mb-6">
                  <Activity size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Latency (Ping)</h3>
                <div className="font-mono text-sm text-slate-500 mb-3">Measured in ms</div>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Measures the time it takes for data to travel. High latency causes the awkward "talking over each other" delay. We verify that ping stays consistently low.
                </p>
              </div>
            </FadeIn>

            {/* Jitter & Packet Loss */}
            <FadeIn delay={0.3}>
              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow h-full">
                <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mb-6">
                  <AlertCircle size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Jitter & Packet Loss</h3>
                <div className="font-mono text-sm text-slate-500 mb-3">Consistency Check</div>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Even with 500 Mbps download speeds, high jitter and packet loss will cause video feeds to freeze, pixelate, or drop audio entirely.
                </p>
              </div>
            </FadeIn>

            {/* Security */}
            <FadeIn delay={0.4}>
              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow h-full">
                <div className="w-12 h-12 rounded-2xl bg-slate-800 text-white flex items-center justify-center mb-6">
                  <Lock size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Security & Encryption</h3>
                <div className="font-mono text-sm text-slate-500 mb-3">WPA2 / WPA3 Audit</div>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Working on an "Open" network leaves you vulnerable to packet sniffing. We highlight venues that enforce strict encryption protocols.
                </p>
              </div>
            </FadeIn>

            {/* VPN */}
            <FadeIn delay={0.5}>
              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow h-full">
                <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-6">
                  <ShieldCheck size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">VPN Compatibility</h3>
                <div className="font-mono text-sm text-slate-500 mb-3">WireGuard / OpenVPN</div>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Some cafes block VPN ports. We run synthetic tests against standard VPN ports and award a "VPN Friendly" badge so you never waste a trip.
                </p>
              </div>
            </FadeIn>

            {/* Captive Portal */}
            <FadeIn delay={0.6}>
              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow h-full">
                <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center mb-6">
                  <Globe size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Captive Portal Detection</h3>
                <div className="font-mono text-sm text-slate-500 mb-3">Frictionless Login</div>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Captive portals frequently kick users off after an hour. Highlighting venues with "No Portal" guarantees a sit-down-and-work experience.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* How It Works (Dual Journey) */}
      <section id="how-it-works" className="py-24 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4">How It Works</h2>
              <p className="text-slate-600 max-w-2xl mx-auto">A seamless ecosystem designed to connect serious remote workers with premium workspaces.</p>
            </div>
          </FadeIn>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* For Business Owner */}
            <FadeIn delay={0.1}>
              <div>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center">
                    <Store size={20} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">For the Business Owner</h3>
                </div>
                
                <div className="space-y-8 relative before:absolute before:inset-0 before:ml-[1.1rem] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
                  {[
                    { title: "Install & Lock", desc: "Download our lightweight verifier app. It securely locks to your specific router hardware to guarantee authenticity." },
                    { title: "Monitor Silently", desc: "The app runs continuous background diagnostics without slowing down your network or Point-of-Sale systems." },
                    { title: "Climb the Ranks", desc: "Your live scores populate on the public leaderboard, proving your quality to the world." },
                    { title: "Fill Empty Seats", desc: "Use our 'Wi-Fi Happy Hour' feature to publicly broadcast your fastest network times, driving foot traffic during daily lulls." }
                  ].map((step, i) => (
                    <div key={i} className="relative flex items-start gap-6">
                      <div className="w-9 h-9 rounded-full bg-white border-2 border-slate-200 flex items-center justify-center text-sm font-bold text-slate-500 z-10 shrink-0 mt-0.5">
                        {i + 1}
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-slate-900 mb-1">{step.title}</h4>
                        <p className="text-slate-600 text-sm leading-relaxed">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>

            {/* For Remote Worker */}
            <FadeIn delay={0.3}>
              <div>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                    <Laptop size={20} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">For the Remote Worker</h3>
                </div>
                
                <div className="space-y-8 relative before:absolute before:inset-0 before:ml-[1.1rem] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
                  {[
                    { title: "Search the Leaderboard", desc: "Filter the map by MOS score, neighborhood, or VPN compatibility to find your perfect spot." },
                    { title: "Run a Pulse Test", desc: "Sitting in an unverified cafe? Run an instant browser test to check the current connection quality." },
                    { title: "Claim Your Clout", desc: "Email your pulse test results directly to the cafe manager. If they sign up, you get permanently credited on their profile as the 'First Discoverer'." }
                  ].map((step, i) => (
                    <div key={i} className="relative flex items-start gap-6">
                      <div className="w-9 h-9 rounded-full bg-white border-2 border-emerald-200 text-emerald-600 flex items-center justify-center text-sm font-bold z-10 shrink-0 mt-0.5">
                        {i + 1}
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-slate-900 mb-1">{step.title}</h4>
                        <p className="text-slate-600 text-sm leading-relaxed">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Trust & Authenticity */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Trust is our currency.</h2>
              <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                We built WiVeriFi to be un-gameable. If a venue is on our leaderboard, you can trust the data is real, live, and accurate.
              </p>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center shrink-0">
                    <ShieldCheck className="text-emerald-400" size={20} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-1">Anti-Spoofing Technology</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">Venues cannot cheat by plugging a laptop straight into the router via an Ethernet cable. Our software detects the connection type and invalidates wired tests.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center shrink-0">
                    <TrendingDown className="text-rose-400" size={20} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-1">Real-Time Trend Arrows</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">Businesses receive green or red arrows next to their rank. If a venue's router starts failing, their rank drops immediately—ensuring the leaderboard is never stale.</p>
                  </div>
                </div>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              {/* Mock Leaderboard UI */}
              <div className="bg-slate-800 rounded-3xl p-6 border border-slate-700 shadow-2xl">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-lg">Live Leaderboard</h3>
                  <span className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    Updating
                  </span>
                </div>
                
                <div className="space-y-3">
                  {[
                    { name: "The Workshop Coffee", mos: "4.9", ping: "12ms", trend: "up" },
                    { name: "Nomad Space Hub", mos: "4.7", ping: "18ms", trend: "up" },
                    { name: "Bean & Byte", mos: "4.2", ping: "45ms", trend: "down" },
                  ].map((venue, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-slate-900/50 border border-slate-700/50">
                      <div className="flex items-center gap-4">
                        <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center font-bold text-sm text-slate-400">
                          #{i + 1}
                        </div>
                        <div className="font-medium">{venue.name}</div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="text-right hidden sm:block">
                          <div className="text-xs text-slate-500 font-mono">Ping</div>
                          <div className="text-sm font-mono">{venue.ping}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs text-slate-500 font-mono">MOS</div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-emerald-400">{venue.mos}</span>
                            {venue.trend === 'up' ? 
                              <TrendingUp size={14} className="text-emerald-500" /> : 
                              <TrendingDown size={14} className="text-rose-500" />
                            }
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-emerald-500 text-white text-center px-6">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Ready to stop guessing?</h2>
            <p className="text-xl text-emerald-50 mb-10">Join the network of verified workspaces and remote workers demanding better connectivity.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-slate-900 text-white font-bold shadow-xl hover:bg-slate-800 hover:scale-105 transition-all">
                Find a Workspace
              </button>
              <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-emerald-600 text-white font-bold border border-emerald-400 shadow-xl hover:bg-emerald-700 transition-all">
                Verify My Venue
              </button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tight text-white">
            <Wifi size={18} className="text-emerald-500" />
            WiVeriFi
          </div>
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-white transition-colors">About</a>
            <a href="#" className="hover:text-white transition-colors">For Nomads</a>
            <a href="#" className="hover:text-white transition-colors">For Venues</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
          </div>
          <div className="text-sm">
            &copy; {new Date().getFullYear()} WiVeriFi. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

