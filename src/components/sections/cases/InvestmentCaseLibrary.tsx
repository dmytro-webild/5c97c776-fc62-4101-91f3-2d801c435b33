import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { 
  INVESTMENT_CASES, 
  type InvestmentCase 
} from "@/data/investmentCases";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import Media from "@/components/kit/Media";
import { 
  Lock, 
  Unlock, 
  Sparkles, 
  CheckCircle2, 
  Award, 
  BookOpen, 
  ShieldCheck, 
  ChevronRight,
  Scale,
  Layers,
  Target
} from "lucide-react";

type CategoryFilter = "All" | "Indian Equities" | "Global Equities" | "Venture Capital" | "Deep Value";

type InvestmentCaseLibraryProps = {
  onRequireSubscription?: () => void;
  onTrialCompleted?: () => void;
  className?: string;
};

export default function InvestmentCaseLibrary({ onRequireSubscription, onTrialCompleted, className }: InvestmentCaseLibraryProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const [selectedCase, setSelectedCase] = useState<InvestmentCase | null>(null);
  
  // Trial pitch completion state
  const [hasCompletedTrial, setHasCompletedTrial] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("investor_lab_trial_done") === "true";
    }
    return false;
  });

  const [activeTrialCaseId, setActiveTrialCaseId] = useState<string | null>(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("investor_lab_trial_case_id") || null;
    }
    return null;
  });

  // Pitch simulation form state
  const [selectedOptionId, setSelectedOptionId] = useState<string>("");
  const [positionAllocation, setPositionAllocation] = useState<number>(10);
  const [pitchRationale, setPitchRationale] = useState<string>("");
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [showSubWallModal, setShowSubWallModal] = useState<boolean>(false);

  const revealSectionRef = useRef<HTMLDivElement>(null);

  const categories: CategoryFilter[] = ["All", "Indian Equities", "Global Equities", "Venture Capital", "Deep Value"];

  const filteredCases = INVESTMENT_CASES.filter(c => {
    if (activeCategory === "All") return true;
    return c.category === activeCategory;
  });

  const handleSelectCase = (caseItem: InvestmentCase) => {
    // If user has completed trial and tries to select a different locked case, show subscription wall
    if (hasCompletedTrial && activeTrialCaseId && activeTrialCaseId !== caseItem.id) {
      setShowSubWallModal(true);
      return;
    }

    setSelectedCase(caseItem);
    setSelectedOptionId(caseItem.decisionOptions[0]?.id ?? "");

    // If this is the trial case already completed, show completed state
    if (hasCompletedTrial && activeTrialCaseId === caseItem.id) {
      setIsSubmitted(true);
    } else {
      setIsSubmitted(false);
    }
  };

  const handleSubmitPitch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCase) return;

    setIsSubmitted(true);
    setHasCompletedTrial(true);
    setActiveTrialCaseId(selectedCase.id);

    if (typeof window !== "undefined") {
      localStorage.setItem("investor_lab_trial_done", "true");
      localStorage.setItem("investor_lab_trial_case_id", selectedCase.id);
    }

    if (onTrialCompleted) {
      onTrialCompleted();
    }

    // Scroll to reveal section
    setTimeout(() => {
      revealSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const chosenOption = selectedCase?.decisionOptions.find(o => o.id === selectedOptionId);

  return (
    <section id="case-library" className={`relative z-[1] py-[var(--section-space)] text-foreground ${className ?? ""}`}>
      <div className="mx-auto w-[var(--container)]">
        
        {/* Header section */}
        <div className="mx-auto max-w-[56rem] text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent">
            <BookOpen className="size-3.5" />
            <span>Documented Investment Cases</span>
          </div>

          <TerminalTitleSweep
            text="Master Investor Case Library"
            className="mt-4 text-[length:var(--text-h1)] leading-[1] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
          />

          <p className="mt-3 font-mono text-sm uppercase tracking-wider text-accent font-semibold">
            Make Your Decision. Then Discover What the Great Investors Did.
          </p>

          <p className="mt-4 text-balance text-[length:var(--text-body)] text-muted-foreground">
            Analyze authentic, historical investment opportunities faced by legend investors like Rakesh Jhunjhunwala, Warren Buffett, Charlie Munger, Peter Lynch, Benjamin Graham, Radhakishan Damani, Vijay Kedia, and Sequoia Capital.
          </p>

          {/* Access Flow Status Indicator */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {!hasCompletedTrial ? (
              <div className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-400">
                <Sparkles className="size-4 animate-pulse text-emerald-400" />
                <span>Free Trial Pitch Available (1/1)</span>
                <span className="text-xs text-emerald-300/80">• Select any case for your free trial pitch</span>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-center gap-3">
                <div className="flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-sm font-medium text-amber-300">
                  <CheckCircle2 className="size-4 text-amber-400" />
                  <span>Free Trial Pitch Completed</span>
                </div>
                <button
                  onClick={() => {
                    if (onRequireSubscription) {
                      onRequireSubscription();
                    } else {
                      document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="btn-primary min-h-[2.5rem] px-4 text-xs tracking-wider"
                >
                  <p className="btn-label flex items-center gap-1.5">
                    <Lock className="size-3.5" /> View Subscription Plans
                  </p>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Category Filters */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-1.5 font-mono text-xs uppercase tracking-wider transition-all ${
                activeCategory === cat
                  ? "bg-accent text-background font-semibold shadow-md"
                  : "border border-border/60 bg-card/60 text-muted-foreground hover:border-accent/40 hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Case Grid */}
        <div className="mt-8 grid gap-[var(--gap)] sm:grid-cols-2 lg:grid-cols-4">
          {filteredCases.map((caseItem, idx) => {
            const isTrialCase = activeTrialCaseId === caseItem.id;
            const isLocked = hasCompletedTrial && !isTrialCase;

            return (
              <motion.article
                key={caseItem.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`kit-card group relative flex flex-col justify-between overflow-hidden p-5 transition-all duration-300 hover:border-accent/50 ${
                  isLocked ? "opacity-85" : ""
                }`}
              >
                <div>
                  {/* Case Thumbnail Image */}
                  <div className="relative mb-3 aspect-[16/10] w-full overflow-hidden rounded-lg border border-border/40">
                    <Media
                      src={caseItem.imageSrc}
                      alt={caseItem.imageAlt}
                      className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <span className="absolute bottom-2 left-2 rounded bg-black/70 px-2 py-0.5 font-mono text-[10px] text-accent uppercase tracking-wider">
                      {caseItem.year}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 font-mono text-xs text-muted-foreground">
                    <span className="rounded bg-muted px-2 py-0.5 text-[10px] uppercase tracking-wider">
                      {caseItem.category}
                    </span>
                    <span className="text-[10px] text-muted-foreground">{caseItem.tag}</span>
                  </div>

                  <h3 className="mt-2.5 text-base font-semibold leading-snug tracking-tight group-hover:text-accent transition-colors">
                    {caseItem.title}
                  </h3>

                  <div className="mt-2 flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                    <ShieldCheck className="size-3.5 text-accent" />
                    <span>{caseItem.investor}</span>
                  </div>

                  <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground line-clamp-3">
                    {caseItem.summary}
                  </p>
                </div>

                {/* Footer action button */}
                <div className="mt-5 border-t border-border/40 pt-4">
                  {isLocked ? (
                    <button
                      onClick={() => handleSelectCase(caseItem)}
                      className="flex w-full items-center justify-between rounded bg-muted/60 px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent/20 hover:text-foreground"
                    >
                      <span className="flex items-center gap-1.5">
                        <Lock className="size-3.5 text-amber-400" /> Locked Case
                      </span>
                      <span className="text-[10px] uppercase font-mono text-amber-400">Subscribe</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => handleSelectCase(caseItem)}
                      className="flex w-full items-center justify-between rounded bg-accent/10 px-3 py-2 text-xs font-medium text-accent transition-colors hover:bg-accent hover:text-background"
                    >
                      <span className="flex items-center gap-1.5">
                        {isTrialCase ? (
                          <>
                            <CheckCircle2 className="size-3.5 text-emerald-400" /> Trial Completed
                          </>
                        ) : (
                          <>
                            <Unlock className="size-3.5" /> Start Free Pitch
                          </>
                        )}
                      </span>
                      <ChevronRight className="size-4" />
                    </button>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Selected Case Dossier & Pitch Terminal Modal */}
        <AnimatePresence>
          {selectedCase && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md overflow-y-auto"
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                className="relative my-8 w-full max-w-4xl rounded-2xl border border-border bg-card p-6 md:p-8 shadow-2xl"
              >
                {/* Top Action Buttons */}
                <div className="absolute right-4 top-4 flex items-center gap-2">
                  <Link
                    to={`/case/${selectedCase.id}`}
                    onClick={() => setSelectedCase(null)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-accent hover:bg-accent hover:text-background transition-colors"
                  >
                    <span>Full Case Page</span>
                    <ChevronRight className="size-3" />
                  </Link>
                  <button
                    onClick={() => setSelectedCase(null)}
                    className="rounded-full border border-border bg-muted/50 p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
                    aria-label="Close Case Modal"
                  >
                    ✕
                  </button>
                </div>

                {/* Case Terminal Header */}
                <div className="flex flex-wrap items-center gap-3 border-b border-border/60 pb-4">
                  <span className="rounded-md bg-accent/15 px-2.5 py-1 font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                    {selectedCase.category}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">
                    Decision Year: <strong className="text-foreground">{selectedCase.year}</strong>
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">
                    Documented Investor: <strong className="text-foreground">{selectedCase.investor}</strong> ({selectedCase.investorRole})
                  </span>
                </div>

                <div className="mt-4 flex flex-col md:flex-row gap-6 items-start">
                  <div className="w-full md:w-1/3 aspect-[16/10] overflow-hidden rounded-xl border border-border/60 shrink-0">
                    <Media
                      src={selectedCase.imageSrc}
                      alt={selectedCase.imageAlt}
                      className="size-full object-cover"
                    />
                  </div>

                  <div className="w-full md:w-2/3">
                    <h2 className="text-xl font-bold tracking-tight md:text-2xl text-foreground">
                      {selectedCase.title}
                    </h2>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Company: <strong className="text-foreground">{selectedCase.company}</strong> | Sector: <strong className="text-foreground">{selectedCase.sector}</strong>
                    </p>
                    <div className="mt-3 rounded-lg border border-accent/30 bg-accent/10 p-3 font-mono text-xs text-accent font-semibold">
                      Make Your Decision. Then Discover What the Great Investors Did.
                    </div>
                  </div>
                </div>

                {/* Dossier Workstation Grid */}
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  
                  {/* Left Column: Business Context & Deep Dive */}
                  <div className="space-y-4 rounded-xl border border-border/60 bg-background/50 p-4">
                    <div>
                      <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                        <BookOpen className="size-4" /> Historical Business Context
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                        {selectedCase.companyBackground}
                      </p>
                    </div>

                    {/* Prominent Deep Dive Section with Image */}
                    <div className="border-t border-border/40 pt-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent font-bold">
                          <Layers className="size-4" /> Deep Dive: Moat & Economics
                        </h4>
                        <span className="font-mono text-[9px] uppercase bg-accent/20 text-accent px-2 py-0.5 rounded border border-accent/30 font-semibold">
                          Prominent Image
                        </span>
                      </div>

                      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-border/60 shadow-sm">
                        <Media
                          src={selectedCase.deepDiveImageSrc}
                          alt={selectedCase.deepDiveImageAlt}
                          className="size-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-2.5">
                          <span className="font-mono text-[10px] text-white/90 bg-black/60 px-2 py-0.5 rounded font-medium">
                            {selectedCase.deepDiveImageAlt}
                          </span>
                        </div>
                      </div>

                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {selectedCase.businessModel}
                      </p>
                    </div>

                    <div className="border-t border-border/40 pt-3">
                      <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                        <Award className="size-4" /> Pre-Decision Opportunity
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                        {selectedCase.investmentOpportunity}
                      </p>
                    </div>
                  </div>

                  {/* Right Column: Prominent Documented Strategy & Pitch Terminal */}
                  <div className="space-y-4 rounded-xl border border-border/60 bg-background/50 p-4">
                    {/* Prominent Strategy Section with Image */}
                    <div className="space-y-3 rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-3">
                      <div className="flex items-center justify-between">
                        <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-400 font-bold">
                          <Target className="size-4" /> Strategy Breakdown ({selectedCase.investor})
                        </h4>
                        <span className="font-mono text-[9px] uppercase bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/30 font-semibold">
                          Prominent Image
                        </span>
                      </div>

                      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-border/60 shadow-sm">
                        <Media
                          src={selectedCase.strategyImageSrc}
                          alt={selectedCase.strategyImageAlt}
                          className="size-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-2.5">
                          <span className="font-mono text-[10px] text-emerald-300 bg-black/60 px-2 py-0.5 rounded font-medium">
                            {selectedCase.strategyImageAlt}
                          </span>
                        </div>
                      </div>

                      <p className="text-xs leading-relaxed text-foreground/90 font-medium">
                        {selectedCase.documentedDecision.investorAction}
                      </p>
                    </div>

                    <div>
                      <h4 className="font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                        Financial Metrics Available at Decision Time
                      </h4>
                      <div className="mt-3 grid grid-cols-2 gap-2">
                        {selectedCase.keyFinancials.map((m, i) => (
                          <div key={i} className="rounded-lg border border-border/40 bg-card p-2.5">
                            <span className="block text-[10px] uppercase font-mono text-muted-foreground">
                              {m.label}
                            </span>
                            <span className="block mt-1 font-mono text-sm font-bold text-foreground">
                              {m.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {!isSubmitted ? (
                      <form onSubmit={handleSubmitPitch} className="border-t border-border/40 pt-4 space-y-4">
                        <div>
                          <label className="block font-mono text-xs uppercase tracking-wider text-foreground font-semibold">
                            {selectedCase.pitchPrompt}
                          </label>
                          <div className="mt-3 space-y-2">
                            {selectedCase.decisionOptions.map((opt) => (
                              <label
                                key={opt.id}
                                className={`flex items-start gap-3 rounded-lg border p-3 cursor-pointer transition-all ${
                                  selectedOptionId === opt.id
                                    ? "border-accent bg-accent/10"
                                    : "border-border/60 bg-card/40 hover:border-border"
                                }`}
                              >
                                <input
                                  type="radio"
                                  name="pitchOption"
                                  value={opt.id}
                                  checked={selectedOptionId === opt.id}
                                  onChange={() => setSelectedOptionId(opt.id)}
                                  className="mt-0.5 accent-accent"
                                />
                                <div>
                                  <span className="block text-xs font-semibold text-foreground">{opt.label}</span>
                                  <span className="block text-[11px] text-muted-foreground mt-0.5">{opt.description}</span>
                                </div>
                              </label>
                            ))}
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between font-mono text-xs text-muted-foreground">
                            <span>How much virtual capital would you invest? (% of portfolio)</span>
                            <span className="font-bold text-accent">{positionAllocation}%</span>
                          </div>
                          <input
                            type="range"
                            min={2}
                            max={30}
                            step={1}
                            value={positionAllocation}
                            onChange={(e) => setPositionAllocation(Number(e.target.value))}
                            className="mt-2 w-full accent-accent"
                          />
                        </div>

                        <div>
                          <label className="block font-mono text-xs uppercase text-muted-foreground mb-1">
                            Why? (Your Investment Rationale & Strategy)
                          </label>
                          <textarea
                            rows={2}
                            value={pitchRationale}
                            onChange={(e) => setPitchRationale(e.target.value)}
                            placeholder="Explain why you chose this path, key catalyst, or margin of safety..."
                            className="w-full rounded-lg border border-border/60 bg-card p-2.5 text-xs text-foreground placeholder:text-muted-foreground/60 focus:border-accent focus:outline-none"
                          />
                        </div>

                        <button
                          type="submit"
                          className="btn-primary min-h-[3rem] w-full tracking-wider text-xs uppercase"
                        >
                          <p className="btn-label flex items-center justify-center gap-2">
                            <Sparkles className="size-4" /> Submit Decision & Discover What Investors Did
                          </p>
                        </button>
                      </form>
                    ) : (
                      <div className="border-t border-border/40 pt-4">
                        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-emerald-300">
                          <div className="flex items-center gap-2 font-semibold text-xs">
                            <CheckCircle2 className="size-4 text-emerald-400" />
                            <span>Your Investment Decision Submitted</span>
                          </div>
                          <p className="mt-1 text-xs text-emerald-300/90">
                            Decision: <strong>{chosenOption?.label ?? "Selected Option"}</strong> | Position Allocation: <strong>{positionAllocation}%</strong>
                          </p>
                          <p className="mt-2 font-mono text-[11px] text-emerald-400 uppercase tracking-wider">
                            Scroll down to reveal the documented historical investor decision!
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Reveal Section: "Learn What the Big Investors Did When They Faced This Decision" */}
                {isSubmitted && (
                  <div ref={revealSectionRef} className="mt-8 border-t-2 border-accent/40 pt-6">
                    <div className="rounded-2xl border border-accent/30 bg-accent/5 p-6 md:p-8">
                      <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-accent font-semibold">
                        <Award className="size-4" /> Historical Decision Reveal
                      </div>

                      <h3 className="mt-2 text-xl font-bold tracking-tight text-foreground md:text-2xl">
                        Learn What the Big Investors Did When They Faced This Decision
                      </h3>

                      <p className="mt-2 font-mono text-xs text-muted-foreground uppercase tracking-wider">
                        Make Your Decision. Then Discover What the Great Investors Did.
                      </p>

                      {/* Educational Comparison Card */}
                      <div className="mt-6 rounded-xl border border-accent/40 bg-card p-5">
                        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-accent font-bold">
                          <Scale className="size-4 text-accent" /> Educational Decision Comparison
                        </div>
                        <div className="mt-3 grid gap-4 md:grid-cols-2 text-xs">
                          <div className="rounded-lg border border-border/60 bg-muted/40 p-3.5">
                            <span className="block font-mono text-[10px] uppercase text-muted-foreground font-semibold">
                              Your Submitted Decision
                            </span>
                            <span className="block mt-1 font-semibold text-foreground text-sm">
                              {chosenOption?.label} ({positionAllocation}% Allocation)
                            </span>
                            {pitchRationale && (
                              <p className="mt-2 text-[11px] text-muted-foreground italic">
                                "{pitchRationale}"
                              </p>
                            )}
                          </div>

                          <div className="rounded-lg border border-accent/40 bg-accent/10 p-3.5">
                            <span className="block font-mono text-[10px] uppercase text-accent font-semibold">
                              Historical Investor Action ({selectedCase.documentedDecision.investor})
                            </span>
                            <span className="block mt-1 font-semibold text-foreground text-sm">
                              {selectedCase.documentedDecision.investorAction}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 grid gap-6 md:grid-cols-2">
                        {/* Investor Action Detailed */}
                        <div className="rounded-xl border border-border/60 bg-card p-5">
                          <span className="block font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                            Documented Investor Strategy ({selectedCase.documentedDecision.investor})
                          </span>
                          <p className="mt-3 text-xs leading-relaxed text-foreground/90 font-medium">
                            {selectedCase.documentedDecision.investorAction}
                          </p>
                        </div>

                        {/* Company Outcome */}
                        <div className="rounded-xl border border-border/60 bg-card p-5">
                          <span className="block font-mono text-xs uppercase tracking-wider text-emerald-400 font-semibold">
                            Company Outcome & Historical Performance
                          </span>
                          <p className="mt-3 text-xs leading-relaxed text-foreground/90 font-medium">
                            {selectedCase.documentedDecision.companyOutcome}
                          </p>
                          <div className="mt-3 rounded bg-emerald-500/10 border border-emerald-500/30 px-3 py-1.5 text-xs font-mono font-bold text-emerald-400">
                            Historical Outcome: {selectedCase.documentedDecision.returnSummary}
                          </div>
                        </div>
                      </div>

                      {/* Educational Takeaways & Lessons */}
                      <div className="mt-6 rounded-xl border border-border/60 bg-card p-5">
                        <span className="block font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                          Key Educational Lessons from {selectedCase.documentedDecision.investor}
                        </span>
                        <ul className="mt-3 space-y-2">
                          {selectedCase.documentedDecision.lessons.map((lesson, lIdx) => (
                            <li key={lIdx} className="flex items-start gap-2 text-xs text-muted-foreground">
                              <CheckCircle2 className="size-3.5 text-accent shrink-0 mt-0.5" />
                              <span className="text-foreground">{lesson}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Trial Pitch Completion Call To Action */}
                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4">
                        <div>
                          <h5 className="font-semibold text-xs text-amber-300">
                            Free Trial Pitch Completed!
                          </h5>
                          <p className="text-xs text-amber-200/80">
                            Explore our subscription plans (Starter ₹299, Pro ₹699, Elite ₹1,099) for post-trial access to all 8 interactive cases.
                          </p>
                        </div>
                        <button
                          onClick={() => {
                            setSelectedCase(null);
                            if (onRequireSubscription) {
                              onRequireSubscription();
                            } else {
                              document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
                            }
                          }}
                          className="btn-primary min-h-[2.5rem] px-5 text-xs uppercase tracking-wider"
                        >
                          <p className="btn-label">View Subscription Plans</p>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Modal for Subscription Wall when selecting a locked case after trial */}
        <AnimatePresence>
          {showSubWallModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="relative max-w-md w-full rounded-2xl border border-amber-500/40 bg-card p-6 text-center shadow-2xl"
              >
                <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-amber-500/20 text-amber-400">
                  <Lock className="size-6" />
                </div>

                <h3 className="mt-4 text-lg font-bold text-foreground">
                  Trial Pitch Completed
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  You have completed your 1 free trial pitch! Upgrade your account with our subscription plans (Starter ₹299, Pro ₹699, or Elite ₹1,099) for full post-trial access to all documented cases and investor decision reveals.
                </p>

                <div className="mt-6 flex flex-col gap-2">
                  <button
                    onClick={() => {
                      setShowSubWallModal(false);
                      if (onRequireSubscription) {
                        onRequireSubscription();
                      } else {
                        document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                    className="btn-primary min-h-[2.75rem] w-full text-xs uppercase tracking-wider"
                  >
                    <p className="btn-label">View Subscription Plans (₹299/mo)</p>
                  </button>

                  <button
                    onClick={() => setShowSubWallModal(false)}
                    className="btn-secondary min-h-[2.5rem] w-full text-xs"
                  >
                    <p className="btn-label">Close</p>
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
