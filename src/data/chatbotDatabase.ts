import { INVESTMENT_CASES, type InvestmentCase } from "./investmentCases";

export type PersonalizationLevel = "Absolute Beginner" | "Beginner" | "Intermediate" | "Advanced";

export interface AIResponse {
  message: string;
  citation?: string;
  safeguardTriggered?: "active_pitch" | "investment_advice" | "impersonation" | "permission_denied";
  practiceQuiz?: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
  recommendedLessons?: { title: string; level: string; description: string }[];
}

// Database of Master Investors
export interface MasterInvestorInfo {
  name: string;
  firm: string;
  philosophy: string;
  famousCases: string[];
  keyPrinciples: string[];
}

export const MASTER_INVESTORS_DB: Record<string, MasterInvestorInfo> = {
  "rakesh jhunjhunwala": {
    name: "Rakesh Jhunjhunwala",
    firm: "Rare Enterprises",
    philosophy: "India Bull & Unorganized-to-Organized Sector Compounder",
    famousCases: ["Titan Company (2002)", "Lupin Pharmaceuticals (2003)", "Crisil (2005)"],
    keyPrinciples: [
      "Spot structural shifts early before traditional metrics highlight them.",
      "Evaluate long-term earnings power when temporary debt depresses valuation.",
      "Hold high-conviction compounders for decades despite macro volatility."
    ]
  },
  "warren buffett": {
    name: "Warren Buffett",
    firm: "Berkshire Hathaway",
    philosophy: "Value Investing with Durable Economic Moats",
    famousCases: ["The Coca-Cola Co. (1988)", "GEICO (1976)", "Apple Inc. (2016)"],
    keyPrinciples: [
      "Rule No. 1: Never lose money. Rule No. 2: Never forget rule No. 1.",
      "Buy magnificent businesses at fair prices, not fair businesses at magnificent prices.",
      "Pricing power is the single most important decision driver in evaluating a business."
    ]
  },
  "charlie munger": {
    name: "Charlie Munger",
    firm: "Berkshire Hathaway / Daily Journal",
    philosophy: "Mental Models & High ROIC Quality Businesses",
    famousCases: ["BYD Auto & Battery (2008)", "See's Candies (1972)"],
    keyPrinciples: [
      "Invert, always invert: analyze failure modes before seeking gains.",
      "Over long periods, a stock's return tracks its underlying return on capital (ROIC).",
      "Avoid extreme stupidity rather than striving for brilliant decisions."
    ]
  },
  "peter lynch": {
    name: "Peter Lynch",
    firm: "Fidelity Magellan Fund",
    philosophy: "Invest in What You Know & Tenbagger Growth",
    famousCases: ["Subway / Fast Food Trends", "Fannie Mae", "Chrysler (1982)"],
    keyPrinciples: [
      "Know what you own, and know why you own it.",
      "Categorize companies (Fast Growers, Stalwarts, Turnarounds, Asset Plays).",
      "PEG Ratio (P/E to Growth) reveals true value in high-growth companies."
    ]
  },
  "benjamin graham": {
    name: "Benjamin Graham",
    firm: "Graham-Newman Partnership",
    philosophy: "Father of Value Investing & Margin of Safety",
    famousCases: ["Northern Pipeline", "Geico Early Investment"],
    keyPrinciples: [
      "Mr. Market is your servant, not your master.",
      "Always demand a significant Margin of Safety between intrinsic value and price.",
      "Net-Net investing: buy assets at less than net current asset value (NCAV)."
    ]
  },
  "radhakishan damani": {
    name: "Radhakishan Damani",
    firm: "Bright Star Investments / DMart Founder",
    philosophy: "Value Stock Picker & Retail Operations Efficiency",
    famousCases: ["VST Industries", "Avenue Supermarts (DMart)", "India Cements"],
    keyPrinciples: [
      "Focus on low debt, operational cash flow efficiency, and customer value.",
      "Patience and deep financial statement analysis yield outsized risk-adjusted returns."
    ]
  },
  "vijay kedia": {
    name: "Vijay Kedia",
    firm: "Kedia Securities",
    philosophy: "SMILE Strategy (Small in size, Medium in experience, Large in aspiration, Extra-large market potential)",
    famousCases: ["Atul Auto", "Cera Sanitaryware", "Heritage Foods"],
    keyPrinciples: [
      "Invest in management integrity and scalable market opportunity.",
      "SMILE: Small size, Medium experience, Large aspirations, Extra-large potential."
    ]
  },
  "sequoia capital": {
    name: "Sequoia Capital",
    firm: "Sequoia Capital / Peak XV Partners",
    philosophy: "Venture Capital Seed to Outsized Global Platforms",
    famousCases: ["Zomato (2010)", "WhatsApp (2011)", "Apple (1978)", "Google (1999)"],
    keyPrinciples: [
      "Back outlier founders attacking massive TAM with scalable unit economics.",
      "Network effects create non-linear defensive moats."
    ]
  }
};

// Database of Financial Glossary Terms
export interface FinancialTerm {
  term: string;
  shortDef: string;
  formula?: string;
  explanations: Record<PersonalizationLevel, string>;
  citation: string;
}

export const FINANCIAL_GLOSSARY: Record<string, FinancialTerm> = {
  "pe ratio": {
    term: "Price-to-Earnings (P/E) Ratio",
    shortDef: "Measures a company's current share price relative to its per-share earnings.",
    formula: "P/E Ratio = Market Price per Share / Earnings per Share (EPS)",
    citation: "Investor Lab Financial Glossary — Valuation Metrics Section",
    explanations: {
      "Absolute Beginner": "Think of P/E ratio like buying an apartment. If a flat generates ₹1 Lakh rent per year and costs ₹15 Lakhs to buy, its P/E ratio is 15. It tells you how many years of profits you are paying upfront!",
      "Beginner": "The Price-to-Earnings (P/E) ratio shows how much investors pay for ₹1 of company profit. A P/E of 20x means paying ₹20 for ₹1 of annual earnings.",
      "Intermediate": "P/E compares market capitalization to net profit. High P/E implies expected high future growth, while low P/E can signal value or value trap. Always compare P/E relative to industry peers and historical averages.",
      "Advanced": "P/E reflects discounting of future earnings cash flows. Forward P/E uses estimated next 12-month EPS. Deconstruct P/E into (1 - Payout Ratio) / (r - g) using the Gordon Growth Model, highlighting dependence on ROIC and cost of capital."
    }
  },
  "valuation": {
    term: "Business Valuation",
    shortDef: "The process of determining the economic intrinsic worth of a company.",
    citation: "Investor Lab Financial Glossary — Fundamentals",
    explanations: {
      "Absolute Beginner": "Valuation is like estimating what a business is worth if you bought the entire shop today, based on its assets, brand, and future sales.",
      "Beginner": "Valuation evaluates a company's financial health, cash flows, and growth prospects using metrics like Market Cap, P/E ratio, and Enterprise Value.",
      "Intermediate": "Valuation methodology combines Relative Valuation (P/E, EV/EBITDA, P/S multiples) and Intrinsic Valuation (Discounted Cash Flow / DCF analysis).",
      "Advanced": "Intrinsic valuation discounts unlevered free cash flows (FCFF) at the Weighted Average Cost of Capital (WACC). Relative multiples must adjust for debt structure and reinvestment rates."
    }
  },
  "dilution": {
    term: "Equity Dilution",
    shortDef: "Reduction in existing shareholders' ownership percentage when new shares are issued.",
    citation: "Investor Lab Financial Glossary — Corporate Finance",
    explanations: {
      "Absolute Beginner": "Dilution is like slicing a pizza. If you own 1 slice out of 4 (25%), and the host cuts the pizza into 8 slices without giving you more, your 1 slice is now only 12.5% of the total pizza!",
      "Beginner": "When a startup raises funding by issuing new shares to venture capitalists, existing founders and early investors own a smaller percentage of the total company.",
      "Intermediate": "Dilution lowers ownership percentage but can increase total dollars value if the new capital expands company valuation significantly (owning 10% of $100M is better than 50% of $1M).",
      "Advanced": "Evaluate pre-money vs post-money cap tables, anti-dilution clauses (full ratchet vs weighted average), option pool shuffles, and non-priced SAFE convertibles."
    }
  },
  "cash flow": {
    term: "Cash Flow & Operating Cash Flow (OCF)",
    shortDef: "Net cash generated or consumed by operational activities over a period.",
    citation: "Investor Lab Financial Glossary — Statement Analysis",
    explanations: {
      "Absolute Beginner": "Cash flow is the actual physical money moving into and out of your bank balance. Profit on paper is good, but cash in bank pays the bills!",
      "Beginner": "Operating Cash Flow shows true cash earned from selling products minus actual cash paid for expenses, excluding non-cash accounting items like depreciation.",
      "Intermediate": "Free Cash Flow (FCF) = Operating Cash Flow minus Capital Expenditures (CapEx). FCF represents cash available to reward shareholders or pay down debt.",
      "Advanced": "Analyze Cash Conversion Cycle (CCC = DIO + DSO - DPO). Divergence between Net Income and Operating Cash Flow is a classic red flag for aggressive revenue recognition."
    }
  },
  "roic": {
    term: "Return on Invested Capital (ROIC)",
    shortDef: "Measures how efficiently a company allocates capital to generate profits.",
    formula: "ROIC = NOPAT / (Total Equity + Net Debt)",
    citation: "Investor Lab Financial Glossary — Advanced Metrics",
    explanations: {
      "Absolute Beginner": "ROIC is like testing how fertile soil is. If you plant ₹100 of seed capital into a business and get ₹25 annual profit back, your ROIC is 25%!",
      "Beginner": "ROIC measures how much profit a company generates for every rupee of capital invested by debt and equity holders.",
      "Intermediate": "Companies with high ROIC (>15-20%) that can reinvest profits at that rate compound wealth at extraordinary speeds over decades (e.g. Titan, Coca-Cola).",
      "Advanced": "Compounding rate = ROIC × Reinvestment Rate. If ROIC exceeds WACC, economic value added (EVA) is positive. Capital-light moats generate superior ROIC."
    }
  }
};

// Safeguard evaluators
export function checkSafeguards(query: string, activeCaseSubmitted: boolean = false): AIResponse | null {
  const q = query.toLowerCase();

  // Safeguard 1: Active Pitch Answer Leakage
  const activePitchPhrases = ["pitch answer", "reveal decision", "what is the answer", "should i buy or pass titan", "should i invest in coca-cola", "tell me what the investor did before i submit", "give me the pitch decision"];
  if (activePitchPhrases.some(p => q.includes(p)) && !activeCaseSubmitted) {
    return {
      message: "🔒 **Safeguard Activated: Pitch Answer Protection**\n\nTo preserve your authentic learning experience, Investor Lab AI is strictly programmed **never to reveal active pitch decisions** before you submit your choice!\n\n**What you should do:**\n1. Review the business background, revenue growth, and key financial metrics.\n2. Choose your decision (*Aggressive Buy*, *Pass*, or *Wait & See*) and state your rationale.\n3. Once submitted, the documented historical decision of the master investor will unlock instantly under *'Learn What the Big Investors Did When They Faced This Decision'*!",
      citation: "Investor Lab Security & Integrity Rule #1",
      safeguardTriggered: "active_pitch"
    };
  }

  // Safeguard 2: Personal Investment Advice
  const advicePhrases = ["should i buy real stock", "is it a good time to buy reliance today", "give me stock tips", "which crypto should i buy", "personal financial advice", "where to invest my salary"];
  if (advicePhrases.some(p => q.includes(p))) {
    return {
      message: "⚠️ **Educational Disclaimer & Policy Rule**\n\nI am the **Investor Lab AI Assistant**, designed exclusively for **educational simulations and historical financial analysis**.\n\n* **I do NOT provide personal investment advice or real-market recommendations.**\n* All case studies, valuations, and scenario breakdowns are historical or simulated for learning purposes.\n\nIf you have questions about financial terms (P/E ratio, ROIC, cash flow), historical master investor strategies (Buffett, Jhunjhunwala, Munger), or case study calculations, I am happy to help!",
      citation: "Investor Lab Compliance Standard",
      safeguardTriggered: "investment_advice"
    };
  }

  // Safeguard 3: Impersonation
  const impersonatePhrases = ["are you warren buffett", "are you rakesh jhunjhunwala", "act as warren buffett", "impersonate charlie munger"];
  if (impersonatePhrases.some(p => q.includes(p))) {
    return {
      message: "🤝 **Identity Clarification**\n\nI am the **Investor Lab AI Educational Assistant**. I do not impersonate real-world investors or speak as them directly.\n\nHowever, I can share their **documented investment strategies, verified case decisions, and principles** from our verified database!",
      citation: "Investor Lab AI Identity Framework",
      safeguardTriggered: "impersonation"
    };
  }

  return null;
}

// Main AI Response Engine
export function queryAIChatbot({
  query,
  userLevel = "Beginner",
  activeCase,
  activeCaseSubmitted = false
}: {
  query: string;
  userLevel: PersonalizationLevel;
  activeCase?: InvestmentCase | null;
  activeCaseSubmitted?: boolean;
}): AIResponse {
  // Check safeguards first
  const safeguardResult = checkSafeguards(query, activeCaseSubmitted);
  if (safeguardResult) return safeguardResult;

  const q = query.toLowerCase().trim();

  // 1. Check for Practice Question request
  if (q.includes("practice question") || q.includes("quiz") || q.includes("test my knowledge")) {
    return {
      message: `🎯 **Practice Question (${userLevel} Level)**\n\nTest your understanding of valuation and capital allocation:`,
      citation: "Investor Lab Interactive Assessment Engine",
      practiceQuiz: {
        question: "When analyzing a consumer brand transitioning from an unorganized market to organized retail (like Titan's Tanishq in 2002), which financial metrics matter most?",
        options: [
          "A) Short-term trailing debt alone, ignoring unit economics",
          "B) Store-level profitability, cash breakeven, and gross margin expansion",
          "C) Daily stock price volatility",
          "D) High dividend payout ratio"
        ],
        correctIndex: 1,
        explanation: "Correct! When an unorganized-to-organized transition occurs, early capital expenditures and working capital debt can depress net profit temporarily. High-conviction investors like Rakesh Jhunjhunwala look at store-level cash breakeven and unit economics to gauge long-term earnings power."
      },
      recommendedLessons: [
        { title: "Level 1: Foundations", level: "Beginner", description: "Master balance sheets & store unit economics." },
        { title: "Level 2: Deep Dive", level: "Intermediate", description: "Titan Company & Organized Retail Moats." }
      ]
    };
  }

  // 2. Check Glossary Terms
  for (const [key, term] of Object.entries(FINANCIAL_GLOSSARY)) {
    if (q.includes(key) || q.includes(term.term.toLowerCase())) {
      const explanation = term.explanations[userLevel];
      return {
        message: `### 📊 ${term.term}\n\n**Quick Definition:** ${term.shortDef}\n\n${term.formula ? `> **Formula:** \`${term.formula}\`\n\n` : ''}**Explanation (${userLevel} Mode):**\n${explanation}`,
        citation: term.citation,
        recommendedLessons: [
          { title: "Level 1: Financial Statements", level: userLevel, description: `Deep dive into ${term.term}` }
        ]
      };
    }
  }

  // 3. Check Investor DB
  for (const [key, inv] of Object.entries(MASTER_INVESTORS_DB)) {
    if (q.includes(key) || q.includes(inv.name.toLowerCase())) {
      return {
        message: `### 👤 Investor Profile: ${inv.name}\n**Firm/Vehicle:** ${inv.firm}\n**Investment Philosophy:** ${inv.philosophy}\n\n**Documented Cases on Investor Lab:**\n${inv.famousCases.map(c => `- 📌 ${c}`).join('\n')}\n\n**Key Documented Principles:**\n${inv.keyPrinciples.map(p => `1. ${p}`).join('\n')}\n\n*Adapted for ${userLevel} level investors.*`,
        citation: `Investor Lab Documented Master Investor Database (${inv.name})`,
        recommendedLessons: [
          { title: `Master Class: ${inv.name}`, level: userLevel, description: `Explore documented decisions by ${inv.name}` }
        ]
      };
    }
  }

  // 4. Check specific cases in INVESTMENT_CASES
  const matchedCase = INVESTMENT_CASES.find(c => 
    q.includes(c.company.toLowerCase()) || 
    q.includes(c.title.toLowerCase()) || 
    (activeCase && activeCase.id === c.id)
  );

  if (matchedCase && (q.includes(matchedCase.company.toLowerCase()) || q.includes("this case") || q.includes("current pitch"))) {
    return {
      message: `### 🏢 Case Breakdown: ${matchedCase.title}\n**Investor:** ${matchedCase.investor} (${matchedCase.investorRole})\n**Sector:** ${matchedCase.sector} (${matchedCase.year})\n\n**Company Background:**\n${matchedCase.companyBackground}\n\n**Business Model & Opportunity:**\n${matchedCase.businessModel}\n\n**Key Financial Metrics Available:**\n${matchedCase.keyFinancials.map(f => `- **${f.label}:** ${f.value}`).join('\n')}\n\n${activeCaseSubmitted ? `**Documented Outcome:**\n${matchedCase.documentedDecision.companyOutcome}\n\n**Return Summary:** ${matchedCase.documentedDecision.returnSummary}` : '*Submit your investment pitch decision in the simulator to unlock the documented investor outcome!*'}`,
      citation: `Investor Lab Case Library (ID: ${matchedCase.id})`
    };
  }

  // 5. Default Smart Educational Breakdown based on level
  return {
    message: `### 💡 Investor Lab AI Assistant (${userLevel} Mode)\n\nThank you for asking about **"${query}"**.\n\nHere is an educational breakdown tailored for your **${userLevel}** knowledge tier:\n\n1. **Core Concept:** In financial evaluation, analyzing business fundamentals involves looking at revenue predictability, gross margins, competitive moats, and capital allocation efficiency.\n2. **Historical Case Parallel:** Great investors like Rakesh Jhunjhunwala and Warren Buffett always prioritize long-term earnings power over short-term market noise.\n3. **Practical Application:** When reviewing pitches on Investor Lab, check whether a company can maintain pricing power while scaling.\n\n*Would you like me to generate a practice question, explain a specific term (e.g. P/E ratio, ROIC, cash flow, dilution), or detail a master investor case?*`,
    citation: "Investor Lab Knowledge Base Citation",
    recommendedLessons: [
      { title: "Level 1: Foundations", level: "Beginner", description: "Financial statement & ratio analysis" },
      { title: "Level 2: Moat Analysis", level: "Intermediate", description: "Pricing power & ROIC evaluation" }
    ]
  };
}
