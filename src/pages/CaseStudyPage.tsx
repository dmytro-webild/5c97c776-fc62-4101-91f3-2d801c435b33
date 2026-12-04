import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { INVESTMENT_CASES, type InvestmentCase } from "@/data/investmentCases";
import Media from "@/components/kit/Media";
import { 
  ArrowLeft, 
  Sparkles, 
  CheckCircle2, 
  BarChart3, 
  Building2, 
  Award, 
  Bot, 
  BookOpen, 
  ChevronRight,
  TrendingUp,
  Layers,
  Target
} from "lucide-react";

export default function CaseStudyPage() {
  const { id } = useParams<{ id: string }>();

  // Find target case study or default to first
  const currentCase: InvestmentCase = 
    INVESTMENT_CASES.find((c) => c.id === id) || INVESTMENT_CASES[0];

  const [selectedOptionId, setSelectedOptionId] = useState<string>(
    currentCase.decisionOptions[0]?.id ?? ""
  );
  const [allocationPct, setAllocationPct] = useState<number>(20);
  const [rationale, setRationale] = useState<string>("");
  const [hasSubmittedDecision, setHasSubmittedDecision] = useState<boolean>(false);

  const chosenOption = currentCase.decisionOptions.find(o => o.id === selectedOptionId);

  const handleSubmitDecision = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSubmittedDecision(true);
    localStorage.setItem("investor_lab_trial_case_id", currentCase.id);
  };

  const openAIChatWithQuery = () => {
    const triggerBtn = document.querySelector('button[aria-label="Open AI Assistant Chat"]') as HTMLButtonElement;
    if (triggerBtn) {
      triggerBtn.click();
    }
  };

  return (
    <div className="py-12 px-[var(--gutter)] max-w-[var(--max-w)] mx-auto min-h-svh">
      {/* Top Header Navigation */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border pb-6">
        <div className="flex items-center gap-3 flex-wrap">
          <Link 
            to="/" 
            className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground hover:text-accent transition-colors"
          >
            <ArrowLeft className="size-3.5" />
            <span>Home</span>
          </Link>
          <span className="text-border">/</span>
          <Link 
            to="/#cases" 
            className="font-mono text-xs text-muted-foreground hover:text-accent transition-colors"
          >
            Case Library
          </Link>
          <span className="text-border">/</span>
          <Link 
            to="/dashboard" 
            className="font-mono text-xs text-muted-foreground hover:text-accent transition-colors"
          >
            Dashboard
          </Link>
          <span className="text-border">/</span>
          <span className="font-mono text-xs text-accent font-semibold truncate max-w-[200px]">
            {currentCase.company}
          </span>
        </div>

        {/* Case Category & Year Tag */}
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs uppercase tracking-wider text-accent font-semibold">
            {currentCase.category}
          </span>
          <span className="rounded-full border border-border bg-card px-3 py-1 font-mono text-xs uppercase text-muted-foreground">
            {currentCase.year}
          </span>
        </div>
      </div>

      {/* Main Dossier Grid */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Dossier Details, Financials, Deep Dive & Strategy (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Header Title Card */}
          <div className="rounded-[var(--radius-card)] border border-border bg-card p-6 md:p-8">
            <div className="flex items-center justify-between text-xs font-mono text-muted-foreground mb-2">
              <span className="flex items-center gap-1.5">
                <Building2 className="size-4 text-accent" />
                <span>Sector: {currentCase.sector}</span>
              </span>
              <span className="text-accent font-semibold">{currentCase.tag}</span>
            </div>

            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
              {currentCase.title}
            </h1>

            <div className="mt-4 flex items-center gap-4 text-xs font-mono text-muted-foreground border-t border-border pt-4">
              <div>
                Documented Investor: <strong className="text-foreground">{currentCase.investor}</strong>
              </div>
              <div>•</div>
              <div>
                Role: <strong className="text-foreground">{currentCase.investorRole}</strong>
              </div>
            </div>
          </div>

          {/* Case Hero Banner */}
          <div className="relative rounded-[var(--radius-card)] overflow-hidden border border-border bg-muted aspect-[16/9]">
            <Media 
              src={currentCase.imageSrc} 
              alt={currentCase.imageAlt}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                  Decision Context ({currentCase.year})
                </p>
                <h3 className="text-xl font-bold text-white mt-1">
                  {currentCase.company} Simulation Dossier
                </h3>
              </div>
            </div>
          </div>

          {/* Detailed Background Cards */}
          <div className="rounded-[var(--radius-card)] border border-border bg-card p-6 space-y-6">
            <div>
              <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent font-semibold mb-2">
                <Building2 className="size-4" />
                <span>1. Company Background</span>
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {currentCase.companyBackground}
              </p>
            </div>

            <div className="border-t border-border pt-6">
              <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent font-semibold mb-2">
                <TrendingUp className="size-4" />
                <span>2. The Investment Opportunity</span>
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {currentCase.investmentOpportunity}
              </p>
            </div>
          </div>

          {/* Prominent Deep Dive Section (Displayed by Default without Tapping) */}
          <div className="rounded-[var(--radius-card)] border border-accent/40 bg-card p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent font-bold">
                <Layers className="size-4" />
                <span>Deep Dive: Moat & Business Economics</span>
              </h3>
              <span className="font-mono text-[10px] uppercase bg-accent/20 text-accent px-2.5 py-0.5 rounded-full border border-accent/30 font-semibold">
                Prominent Analysis
              </span>
            </div>

            {/* Prominent Deep Dive Image */}
            <div className="relative rounded-xl overflow-hidden border border-border aspect-[16/9] shadow-md">
              <Media 
                src={currentCase.deepDiveImageSrc} 
                alt={currentCase.deepDiveImageAlt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-4">
                <span className="font-mono text-xs text-white/90 bg-black/60 px-3 py-1 rounded-md backdrop-blur-sm font-semibold">
                  {currentCase.deepDiveImageAlt}
                </span>
              </div>
            </div>

            <p className="text-sm text-foreground/90 leading-relaxed pt-2">
              {currentCase.businessModel}
            </p>
          </div>

          {/* Prominent Strategy Section (Displayed by Default without Tapping) */}
          <div className="rounded-[var(--radius-card)] border border-emerald-500/40 bg-card p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-400 font-bold">
                <Target className="size-4" />
                <span>Documented Strategy & Execution ({currentCase.investor})</span>
              </h3>
              <span className="font-mono text-[10px] uppercase bg-emerald-500/20 text-emerald-400 px-2.5 py-0.5 rounded-full border border-emerald-500/30 font-semibold">
                Strategy Breakdown
              </span>
            </div>

            {/* Prominent Strategy Image */}
            <div className="relative rounded-xl overflow-hidden border border-border aspect-[16/9] shadow-md">
              <Media 
                src={currentCase.strategyImageSrc} 
                alt={currentCase.strategyImageAlt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-4">
                <span className="font-mono text-xs text-emerald-300 bg-black/60 px-3 py-1 rounded-md backdrop-blur-sm font-semibold">
                  {currentCase.strategyImageAlt}
                </span>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4">
                <span className="block font-mono text-xs uppercase tracking-wider text-emerald-400 font-bold mb-1">
                  Master Investor Execution
                </span>
                <p className="text-xs text-foreground leading-relaxed">
                  {currentCase.documentedDecision.investorAction}
                </p>
              </div>

              <div className="rounded-xl border border-border bg-background p-4">
                <span className="block font-mono text-xs uppercase tracking-wider text-accent font-semibold mb-2">
                  Strategy Lessons & Takeaways
                </span>
                <ul className="space-y-1.5">
                  {currentCase.documentedDecision.lessons.map((lesson, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-muted-foreground">
                      <span className="text-accent font-bold font-mono">{idx + 1}.</span>
                      <span>{lesson}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Financial Metrics */}
          <div className="rounded-[var(--radius-card)] border border-border bg-card p-6">
            <h3 className="font-mono text-xs uppercase tracking-wider text-accent font-semibold mb-4 flex items-center gap-2">
              <BarChart3 className="size-4" />
              <span>Key Financial Metrics & Pre-Decision Data ({currentCase.year})</span>
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {currentCase.keyFinancials.map((m, i) => (
                <div key={i} className="rounded-xl border border-border bg-background p-3.5">
                  <span className="block text-[10px] uppercase font-mono text-muted-foreground">
                    {m.label}
                  </span>
                  <span className="block text-base font-bold text-foreground mt-1">
                    {m.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Pitch Decision Terminal (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Pitch Decision Card */}
          <div className="rounded-[var(--radius-card)] border border-border bg-card p-6 shadow-xl sticky top-6">
            <div className="flex items-center justify-between border-b border-border pb-4 mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="size-5 text-accent" />
                <h3 className="text-lg font-bold text-foreground">Capital Decision Terminal</h3>
              </div>
              <span className="font-mono text-[10px] uppercase bg-accent/20 text-accent px-2.5 py-0.5 rounded-full border border-accent/30 font-semibold">
                Interactive Pitch
              </span>
            </div>

            {!hasSubmittedDecision ? (
              <form onSubmit={handleSubmitDecision} className="space-y-5">
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-foreground font-semibold mb-3">
                    {currentCase.pitchPrompt}
                  </label>
                  <div className="space-y-2.5">
                    {currentCase.decisionOptions.map((opt) => (
                      <label
                        key={opt.id}
                        className={`flex items-start gap-3 rounded-xl border p-3.5 cursor-pointer transition-all ${
                          selectedOptionId === opt.id
                            ? "border-accent bg-accent/10 text-foreground"
                            : "border-border bg-background hover:border-accent/50"
                        }`}
                      >
                        <input
                          type="radio"
                          name="decisionOption"
                          value={opt.id}
                          checked={selectedOptionId === opt.id}
                          onChange={() => setSelectedOptionId(opt.id)}
                          className="mt-0.5 text-accent focus:ring-accent"
                        />
                        <div>
                          <p className="text-xs font-bold font-mono">{opt.label}</p>
                          <p className="text-[11px] text-muted-foreground mt-0.5">{opt.description}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Portfolio Allocation Slider */}
                <div>
                  <div className="flex justify-between items-center text-xs font-mono mb-1.5">
                    <span className="uppercase text-muted-foreground font-semibold">Portfolio Capital Allocation</span>
                    <span className="text-accent font-bold">{allocationPct}% Capital</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="50"
                    step="5"
                    value={allocationPct}
                    onChange={(e) => setAllocationPct(Number(e.target.value))}
                    className="w-full accent-accent cursor-pointer"
                  />
                </div>

                {/* Investment Rationale Input */}
                <div>
                  <label className="block font-mono text-xs uppercase text-muted-foreground mb-1 font-semibold">
                    Analyst Rationale (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={rationale}
                    onChange={(e) => setRationale(e.target.value)}
                    placeholder="Document your investment thesis..."
                    className="w-full rounded-xl border border-border bg-background p-3 text-xs text-foreground placeholder:text-muted-foreground/60 focus:border-accent focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary w-full py-3.5 text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="size-4" />
                  <span>Register Your Pitch Choice</span>
                </button>
              </form>
            ) : (
              /* Decision Registered View */
              <div className="space-y-6">
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold">
                    <CheckCircle2 className="size-4" />
                    <span>Decision Registered</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Your Selection: <strong className="text-foreground">{chosenOption?.label}</strong> ({allocationPct}% capital)
                  </p>
                </div>

                {/* Historical Master Investor Summary */}
                <div className="rounded-xl border border-accent/40 bg-accent/5 p-5 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-accent font-bold">
                    <Award className="size-4" />
                    <span>Historical Outcome & Return</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {currentCase.documentedDecision.companyOutcome}
                  </p>
                  <p className="text-xs font-bold text-accent font-mono border-t border-border/60 pt-3">
                    Historical Return: {currentCase.documentedDecision.returnSummary}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setHasSubmittedDecision(false)}
                    className="btn-secondary flex-1 py-2.5 text-xs font-mono uppercase tracking-wider"
                  >
                    Change Choice
                  </button>
                  <Link
                    to="/dashboard"
                    className="btn-primary flex-1 py-2.5 text-xs font-mono uppercase tracking-wider text-center"
                  >
                    View Terminal
                  </Link>
                </div>
              </div>
            )}

            {/* AI Assistant Quick Prompt */}
            <div className="mt-6 pt-4 border-t border-border flex items-center justify-between text-xs font-mono">
              <span className="text-muted-foreground flex items-center gap-1.5">
                <Bot className="size-4 text-accent" />
                <span>Have questions on this case?</span>
              </span>
              <button
                type="button"
                onClick={openAIChatWithQuery}
                className="text-accent font-semibold hover:underline flex items-center gap-1"
              >
                Ask AI Assistant <ChevronRight className="size-3" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Related Cases Section */}
      <div className="mt-16 border-t border-border pt-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
            <BookOpen className="size-5 text-accent" />
            <span>More Documented Case Simulations</span>
          </h2>
          <Link to="/#cases" className="font-mono text-xs text-accent hover:underline flex items-center gap-1">
            View All Cases <ChevronRight className="size-3" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {INVESTMENT_CASES.filter((c) => c.id !== currentCase.id).slice(0, 3).map((item) => (
            <Link
              key={item.id}
              to={`/case/${item.id}`}
              className="rounded-xl border border-border bg-card p-4 hover:border-accent transition-colors block"
            >
              <div className="flex items-center justify-between text-xs font-mono text-muted-foreground">
                <span>{item.category}</span>
                <span className="text-accent">{item.year}</span>
              </div>
              <h4 className="text-sm font-bold text-foreground mt-2 line-clamp-1">{item.title}</h4>
              <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{item.summary}</p>
              <div className="mt-3 pt-2 border-t border-border flex items-center justify-between text-xs font-mono text-accent">
                <span>Investor: {item.investor}</span>
                <ChevronRight className="size-3" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
