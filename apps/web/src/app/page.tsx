import Link from "next/link";
import { ArrowRight, BarChart3, Target, DollarSign, Globe, Zap, Shield, TrendingUp } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent" />
        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm mb-6">
              <Zap className="h-4 w-4" />
              <span>Powered by bbscope</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-slate-100 mb-6">
              Track bug bounty
              <span className="block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                programs smarter
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-400 mb-8 max-w-2xl">
              Real-time intelligence across HackerOne, Bugcrowd, Intigriti, YesWeHack and Immunefi.
              Monitor changes, discover programs, and never miss an opportunity.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/programs" className="btn btn-primary text-base px-8 py-3">
                Explore Programs
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link href="/latest" className="btn btn-secondary text-base px-8 py-3">
                Latest Updates
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y border-slate-800 bg-surface-dark">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard label="Platforms" value="5+" icon={Globe} />
            <StatCard label="Programs Tracked" value="10K+" icon={Target} />
            <StatCard label="Targets Indexed" value="500K+" icon={BarChart3} />
            <StatCard label="Real-time Updates" value="Live" icon={TrendingUp} />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 mb-4">
              Everything you need to track bounties
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Powerful features designed for security researchers and bug bounty hunters.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={Target}
              title="Program Discovery"
              description="Browse and search bug bounty programs across multiple platforms with advanced filtering."
            />
            <FeatureCard
              icon={BarChart3}
              title="Target Intelligence"
              description="Monitor target additions, removals, and scope changes in real-time across all platforms."
            />
            <FeatureCard
              icon={DollarSign}
              title="Reward Tracking"
              description="Normalized bounty ranges and reward information to help you prioritize targets."
            />
            <FeatureCard
              icon={Shield}
              title="Lifecycle Monitoring"
              description="Track program states from New and Upcoming to Active, Suspended, Reactivated, and Closed."
            />
            <FeatureCard
              icon={Globe}
              title="Platform Analytics"
              description="Platform-level statistics and program distribution to understand the landscape."
            />
            <FeatureCard
              icon={Zap}
              title="Canonical Links"
              description="Persistent deep links that survive URL changes. Share and bookmark with confidence."
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-slate-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 mb-4">
            Ready to start tracking?
          </h2>
          <p className="text-lg text-slate-400 mb-8 max-w-xl mx-auto">
            Get started with BugRadar today and stay ahead of the bug bounty game.
          </p>
          <Link href="/programs" className="btn btn-primary text-base px-8 py-3">
            Get Started
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}

function StatCard({ label, value, icon: Icon }: { label: string; value: string; icon: React.ComponentType<{ className?: string }> }) {
  return (
    <div className="text-center">
      <Icon className="h-8 w-8 text-primary mx-auto mb-2 opacity-80" />
      <div className="text-3xl font-bold text-slate-100 mb-1">{value}</div>
      <div className="text-sm text-slate-400">{label}</div>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, description }: { icon: React.ComponentType<{ className?: string }>; title: string; description: string }) {
  return (
    <div className="card group">
      <div className="flex items-center gap-3 mb-4">
        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 border border-primary/20">
          <Icon className="h-5 w-5 text-primary" />
        </div>
        <h3 className="text-lg font-semibold text-slate-100 group-hover:text-primary transition-colors">
          {title}
        </h3>
      </div>
      <p className="text-slate-400 leading-relaxed">{description}</p>
    </div>
  );
}
