import { Link } from "react-router-dom";
import { 
  useSubscription, 
  type SubscriptionTier 
} from "@/utils/subscriptionStore";
import { INVESTMENT_CASES } from "@/data/investmentCases";
import { 
  ArrowLeft,
  BookOpen, 
  Bot, 
  Sparkles, 
  Lock, 
  ShieldCheck, 
  ChevronRight, 
  PieChart, 
  Zap
} from "lucide-react";

export default function DashboardPage() {
  const { tier, permissions, setTier } = useSubscription();

  const walletAmount = tier === "Starter" ? "₹1,00,000" : tier === "Pro" ? "₹3,00,000" : "₹10,00,000";

  return (
    <div className="py-20 px-[var(--gutter)] max-w-[var(--max-w)] mx-auto min-h-svh">
      {/* Top Banner / Welcome */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border pb-8">
        <div>
          <Link to="/" className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground hover:text-accent transition-colors mb-3">
            <ArrowLeft className="size-3.5" />
            <span>Back to Home</span>
          </Link>
          <div className="flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs uppercase tracking-wider text-accent mb-3 w-fit">
            <Zap className="size-3.5" />
            <span>Interactive Simulator Dashboard</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Investor Lab Analyst Terminal
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Track your virtual capital decisions, document master investor reveals, and consult the AI Educational Assistant.
          </p>
        </div>

        {/* Plan Switcher Badge */}
        <div className="flex items-center gap-3 bg-card border border-border p-3 rounded-2xl">
          <div>
            <p className="font-mono text-[10px] uppercase text-muted-foreground">Subscription Level</p>
            <p className="text-base font-bold text-foreground flex items-center gap-1.5">
              <span>{tier} Plan</span>
              {tier === "Starter" ? (
                <span className="text-[10px] font-mono bg-destructive/10 text-destructive px-2 py-0.5 rounded-full border border-destructive/20">
                  Starter (No AI)
                </span>
              ) : (
                <span className="text-[10px] font-mono bg-accent/20 text-accent px-2 py-0.5 rounded-full border border-accent/30">
                  {tier === "Pro" ? "Educational AI" : "Full Access AI"}
                </span>
              )}
            </p>
          </div>

          <div className="flex items-center gap-1">
            {(["Starter", "Pro", "Elite"] as SubscriptionTier[]).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTier(t)}
                className={`px-2.5 py-1 text-xs font-mono rounded-lg transition-colors border ${
                  tier === t 
                    ? "bg-primary text-primary-foreground border-primary" 
                    : "bg-background text-muted-foreground border-border hover:border-accent"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
        <div className="p-5 rounded-[var(--radius-card)] bg-card border border-border flex flex-col justify-between">
          <div className="flex items-center justify-between text-muted-foreground font-mono text-xs uppercase">
            <span>Virtual Wallet</span>
            <PieChart className="size-4 text-accent" />
          </div>
          <div className="mt-4">
            <p className="text-2xl md:text-3xl font-bold text-foreground">{walletAmount}</p>
            <p className="text-xs text-muted-foreground mt-1">Simulated Capital Allocated</p>
          </div>
        </div>

        <div className="p-5 rounded-[var(--radius-card)] bg-card border border-border flex flex-col justify-between">
          <div className="flex items-center justify-between text-muted-foreground font-mono text-xs uppercase">
            <span>Case Studies</span>
            <BookOpen className="size-4 text-accent" />
          </div>
          <div className="mt-4">
            <p className="text-2xl md:text-3xl font-bold text-foreground">8 Cases</p>
            <p className="text-xs text-muted-foreground mt-1">Documented Investor Cases</p>
          </div>
        </div>

        <div className="p-5 rounded-[var(--radius-card)] bg-card border border-border flex flex-col justify-between">
          <div className="flex items-center justify-between text-muted-foreground font-mono text-xs uppercase">
            <span>Free Trial Pitch</span>
            <ShieldCheck className="size-4 text-emerald-500" />
          </div>
          <div className="mt-4">
            <p className="text-2xl md:text-3xl font-bold text-emerald-500">Unlocked</p>
            <p className="text-xs text-muted-foreground mt-1">1 Full Pitch Completed</p>
          </div>
        </div>

        <div className="p-5 rounded-[var(--radius-card)] bg-card border border-border flex flex-col justify-between">
          <div className="flex items-center justify-between text-muted-foreground font-mono text-xs uppercase">
            <span>AI Assistant</span>
            <Bot className="size-4 text-accent" />
          </div>
          <div className="mt-4">
            <p className={`text-2xl md:text-3xl font-bold ${permissions.hasAccess ? "text-accent" : "text-destructive"}`}>
              {permissions.hasAccess ? "Active" : "Restricted"}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {permissions.hasAccess ? `${permissions.maxDailyQueries === 99999 ? "Unlimited" : "25 queries/day"} (${tier})` : "Requires Pro or Elite Plan"}
            </p>
          </div>
        </div>
      </div>

      {/* Main Dashboard Section */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Columns: Investment Case Activity */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-[var(--radius-card)] border border-border bg-card p-6">
            <div className="flex items-center justify-between border-b border-border pb-4 mb-4">
              <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
                <BookOpen className="size-5 text-accent" />
                <span>Featured Investment Cases</span>
              </h2>
              <Link to="/#cases" className="text-xs font-mono text-accent hover:underline flex items-center gap-1">
                View All 8 Cases <ChevronRight className="size-3" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {INVESTMENT_CASES.slice(0, 4).map((c) => (
                <div key={c.id} className="rounded-xl border border-border bg-background p-4 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono text-muted-foreground">
                      <span>{c.sector}</span>
                      <span className="text-accent">{c.year}</span>
                    </div>
                    <h3 className="text-base font-semibold text-foreground mt-2">
                      {c.company}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                      {c.summary}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-border flex items-center justify-between text-xs font-mono">
                    <span className="text-muted-foreground">Investor: {c.investor}</span>
                    <Link to="/#cases" className="text-accent font-semibold hover:underline">
                      Simulate Pitch
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: AI Educational Assistant & Controls */}
        <div className="space-y-6">
          <div className="rounded-[var(--radius-card)] border border-border bg-deep text-deep-foreground p-6">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-accent/20 border border-accent/40 text-accent">
                <Sparkles className="size-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">AI Educational Assistant</h3>
                <p className="text-xs text-accent font-mono">Floating on bottom-right of all pages</p>
              </div>
            </div>

            <p className="mt-4 text-xs text-muted-foreground leading-relaxed">
              Ask about P/E ratios, valuation models, equity dilution, cash flow analysis, or historical master investor strategies (Rakesh Jhunjhunwala, Warren Buffett, Charlie Munger).
            </p>

            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between rounded-lg bg-white/5 p-2.5 font-mono text-xs">
                <span>Starter Plan Access</span>
                <span className="text-destructive font-bold flex items-center gap-1">
                  <Lock className="size-3" /> Locked
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-white/5 p-2.5 font-mono text-xs">
                <span>Pro Plan Access</span>
                <span className="text-accent font-bold">25 Queries / Day</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-white/5 p-2.5 font-mono text-xs">
                <span>Elite Plan Access</span>
                <span className="text-emerald-400 font-bold">Unlimited + Practice Quizzes</span>
              </div>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => {
                  const triggerBtn = document.querySelector('button[aria-label="Open AI Assistant Chat"]') as HTMLButtonElement;
                  if (triggerBtn) triggerBtn.click();
                }}
                className="btn-primary w-full py-3 text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <Bot className="size-4" />
                <span>Open AI Assistant Widget</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
