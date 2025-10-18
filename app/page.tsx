'use client';
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Database, ShieldCheck, Zap, BarChart3, Workflow, GitBranch, Mail } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

// One-file, production-ready landing page for a "datasets as a service" company
// Brand: AccelData (you can rename). Focus: clean, modern, credible.
// Tailwind is assumed available. All content is placeholder and easily editable.

export default function AccelDataLanding() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-950 to-zinc-900 text-zinc-100">
      {/* Nav */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-zinc-950/60 border-b border-zinc-800/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-zinc-800 grid place-items-center">
              <GitBranch className="h-4 w-4" />
            </div>
            <span className="font-semibold tracking-tight">AccelData</span>
            <Badge className="ml-2" variant="secondary">Beta</Badge>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-zinc-300">
            <a href="#solutions" className="hover:text-zinc-50">Solutions</a>
            <a href="#datasets" className="hover:text-zinc-50">Datasets</a>
            <a href="#pricing" className="hover:text-zinc-50">Pricing</a>
            <a href="#faq" className="hover:text-zinc-50">FAQ</a>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" className="hidden sm:inline-flex">Sign in</Button>
            <Button className="group">Get API Key <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-0.5 transition-transform"/></Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-20" aria-hidden>
          <div className="mx-auto max-w-5xl h-[420px] blur-3xl bg-[radial-gradient(circle_at_20%_20%,#60a5fa,transparent_35%),radial-gradient(circle_at_80%_30%,#34d399,transparent_35%),radial-gradient(circle_at_50%_80%,#f59e0b,transparent_35%)]" />
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <Badge className="mb-4" variant="secondary">Datasets • Benchmarks • APIs</Badge>
            <h1 className="text-4xl sm:text-6xl font-semibold leading-tight tracking-tight">
              High‑quality, ready‑to‑use datasets for AI teams and builders
            </h1>
            <p className="mt-5 text-lg text-zinc-300">
              AccelData delivers curated, documented datasets and simple APIs so you can train, evaluate, and deploy models faster—no scraping, no clean‑up, no guesswork.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Button size="lg" className="group">
                Explore the Catalog <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-0.5 transition-transform"/>
              </Button>
              <Button size="lg" variant="secondary">Book a Demo</Button>
            </div>
            <p className="mt-3 text-xs text-zinc-400">Loved by ML engineers, researchers, and startups.</p>
          </motion.div>
        </div>
      </section>

      {/* Social proof / stats */}
      <section className="py-8 border-y border-zinc-800/60 bg-zinc-950/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            ["120+", "Curated datasets"],
            ["98%", "Schema coverage"],
            ["<24h", "SLA on requests"],
            ["GDPR/CCPA", "Compliant workflows"],
          ].map(([k, v]) => (
            <div key={k} className="space-y-1">
              <div className="text-3xl font-semibold tracking-tight">{k}</div>
              <div className="text-sm text-zinc-400">{v}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Solutions */}
      <section id="solutions" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">Built for real use‑cases</h2>
            <p className="mt-3 text-zinc-300">From model training to analytics, AccelData reduces time‑to‑value with clean schemas, versioned releases, and strong documentation.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-zinc-900/50 border-zinc-800">
              <CardContent className="p-6">
                <div className="h-10 w-10 rounded-xl bg-zinc-800 grid place-items-center mb-4"><Database className="h-5 w-5"/></div>
                <h3 className="text-lg font-medium">Clean, consistent schemas</h3>
                <p className="mt-2 text-sm text-zinc-400">Typed columns, units, and validation. Save hours of wrangling and focus on modeling.</p>
              </CardContent>
            </Card>
            <Card className="bg-zinc-900/50 border-zinc-800">
              <CardContent className="p-6">
                <div className="h-10 w-10 rounded-xl bg-zinc-800 grid place-items-center mb-4"><Zap className="h-5 w-5"/></div>
                <h3 className="text-lg font-medium">Fast access APIs</h3>
                <p className="mt-2 text-sm text-zinc-400">Batch downloads or query via REST. SDKs for Python and JS with usage examples.</p>
              </CardContent>
            </Card>
            <Card className="bg-zinc-900/50 border-zinc-800">
              <CardContent className="p-6">
                <div className="h-10 w-10 rounded-xl bg-zinc-800 grid place-items-center mb-4"><ShieldCheck className="h-5 w-5"/></div>
                <h3 className="text-lg font-medium">Compliance & licensing</h3>
                <p className="mt-2 text-sm text-zinc-400">Clear rights, audit trails, and privacy‑aware pipelines for peace of mind.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Dataset Catalog */}
      <section id="datasets" className="py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-6">
            <div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">Featured datasets</h2>
              <p className="mt-3 text-zinc-300">A snapshot of what teams use most. Each dataset includes a data dictionary, sample notebook, and benchmarks.</p>
            </div>
            <Button variant="secondary">View full catalog</Button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <BarChart3 className="h-5 w-5"/>,
                title: "Thermal Protection Systems (TPS) Simulation Corpus",
                desc: "13,200+ runs across 12 materials × 10 thicknesses with back‑face temp and mass outcomes.",
                badge: "Aerospace",
              },
              {
                icon: <Workflow className="h-5 w-5"/>,
                title: "Drilling Ops Time‑Series (Utah FORGE style)",
                desc: "10‑s telemetry with engineered physics features and risk labels (MSE, hydraulics, cavitation).",
                badge: "Energy",
              },
              {
                icon: <Database className="h-5 w-5"/>,
                title: "Retail Ops + Payments",
                desc: "Daily POS aggregates, fee breakdowns, and anomaly tags for small shops and stations.",
                badge: "SMB",
              },
            ].map((d) => (
              <Card key={d.title} className="bg-zinc-900/50 border-zinc-800 hover:border-zinc-700 transition">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-zinc-800 grid place-items-center">{d.icon}</div>
                    <Badge variant="outline">{d.badge}</Badge>
                  </div>
                  <h3 className="mt-4 text-lg font-medium">{d.title}</h3>
                  <p className="mt-2 text-sm text-zinc-400">{d.desc}</p>
                  <div className="mt-4 flex items-center gap-3">
                    <Button size="sm">Preview schema</Button>
                    <Button size="sm" variant="secondary">Download sample</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Email capture */}
      <section className="py-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl font-semibold tracking-tight">Get launch updates</h3>
          <p className="mt-2 text-zinc-300">Join the waitlist for early access, discounts, and data drops.</p>
          <form className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <div className="relative w-full sm:w-96">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400"/>
              <Input type="email" placeholder="you@company.com" className="pl-10 bg-zinc-900 border-zinc-800"/>
            </div>
            <Button type="submit" className="">Join waitlist</Button>
          </form>
          <p className="mt-2 text-xs text-zinc-500">We’ll never share your email. Unsubscribe anytime.</p>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 border-y border-zinc-800/60 bg-zinc-950/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">Simple pricing</h2>
            <p className="mt-3 text-zinc-300">Start free, scale as you go. Custom licensing available.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[{
              name: "Starter",
              price: "$0",
              blurb: "For students & hobbyists",
              features: ["Free samples", "Public datasets", "Email support"],
              cta: "Start free",
            },{
              name: "Pro",
              price: "$99/mo",
              blurb: "For startups & teams",
              features: ["Full catalog access", "API keys (100k rows/mo)", "Priority support"],
              cta: "Start trial",
            },{
              name: "Enterprise",
              price: "Custom",
              blurb: "For companies at scale",
              features: ["SLA & SSO", "On‑prem options", "Custom licensing"],
              cta: "Contact sales",
            }].map((p) => (
              <Card key={p.name} className="bg-zinc-900/50 border-zinc-800">
                <CardContent className="p-6">
                  <div className="flex items-baseline justify-between">
                    <h3 className="text-lg font-medium">{p.name}</h3>
                    <div className="text-2xl font-semibold">{p.price}</div>
                  </div>
                  <p className="mt-1 text-sm text-zinc-400">{p.blurb}</p>
                  <ul className="mt-4 space-y-2 text-sm text-zinc-300 list-disc list-inside">
                    {p.features.map((f) => <li key={f}>{f}</li>)}
                  </ul>
                  <Button className="mt-5 w-full">{p.cta}</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">FAQ</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {[{
              q: "Where does the data come from?",
              a: "We combine public sources, partner feeds, and simulated corpora with documented provenance and versioning.",
            },{
              q: "How are datasets validated?",
              a: "Every release runs against unit tests (schema, ranges, units), anomaly checks, and manual spot reviews.",
            },{
              q: "Do you offer student discounts?",
              a: "Yes—students and educators can request extended Pro trials.",
            },{
              q: "Can I request a custom dataset?",
              a: "Absolutely. Tell us your spec and we’ll scope the build and licensing.",
            }].map((item) => (
              <Card key={item.q} className="bg-zinc-900/50 border-zinc-800">
                <CardContent className="p-6">
                  <div className="font-medium">{item.q}</div>
                  <p className="mt-2 text-sm text-zinc-400">{item.a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-4 gap-8 text-sm">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="h-8 w-8 rounded-xl bg-zinc-800 grid place-items-center">
                <GitBranch className="h-4 w-4" />
              </div>
              <span className="font-semibold">AccelData</span>
            </div>
            <p className="text-zinc-400">Datasets that help you ship faster and smarter.</p>
          </div>
          <div>
            <div className="font-medium mb-3">Company</div>
            <ul className="space-y-2 text-zinc-400">
              <li><a className="hover:text-zinc-100" href="#">About</a></li>
              <li><a className="hover:text-zinc-100" href="#">Careers</a></li>
              <li><a className="hover:text-zinc-100" href="#">Press</a></li>
            </ul>
          </div>
          <div>
            <div className="font-medium mb-3">Resources</div>
            <ul className="space-y-2 text-zinc-400">
              <li><a className="hover:text-zinc-100" href="#">Docs</a></li>
              <li><a className="hover:text-zinc-100" href="#">API</a></li>
              <li><a className="hover:text-zinc-100" href="#">Status</a></li>
            </ul>
          </div>
          <div>
            <div className="font-medium mb-3">Legal</div>
            <ul className="space-y-2 text-zinc-400">
              <li><a className="hover:text-zinc-100" href="#">Terms</a></li>
              <li><a className="hover:text-zinc-100" href="#">Privacy</a></li>
              <li><a className="hover:text-zinc-100" href="#">Licensing</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 text-center text-xs text-zinc-500">© {new Date().getFullYear()} AccelData, Inc. All rights reserved.</div>
      </footer>
    </div>
  );
}
