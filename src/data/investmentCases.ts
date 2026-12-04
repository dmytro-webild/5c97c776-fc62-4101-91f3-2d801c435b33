export interface FinancialMetric {
  label: string;
  value: string;
}

export interface DocumentedDecision {
  investor: string;
  investorRole: string;
  investorAction: string;
  companyOutcome: string;
  returnSummary: string;
  lessons: string[];
}

export interface InvestmentCase {
  id: string;
  title: string;
  investor: string;
  investorRole: string;
  company: string;
  sector: string;
  year: string;
  category: "Indian Equities" | "Global Equities" | "Venture Capital" | "Deep Value";
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  tag: string;
  summary: string;
  companyBackground: string;
  businessModel: string;
  investmentOpportunity: string;
  imageSrc: string;
  imageAlt: string;
  deepDiveImageSrc: string;
  deepDiveImageAlt: string;
  strategyImageSrc: string;
  strategyImageAlt: string;
  keyFinancials: FinancialMetric[];
  pitchPrompt: string;
  decisionOptions: {
    id: string;
    label: string;
    description: string;
  }[];
  documentedDecision: DocumentedDecision;
}

export const INVESTMENT_CASES: InvestmentCase[] = [
  {
    id: "titan-rakesh-jhunjhunwala",
    title: "Titan Company — The Organized Retail Revolution",
    investor: "Rakesh Jhunjhunwala",
    investorRole: "Rare Enterprises",
    company: "Titan Company Ltd",
    sector: "Consumer Goods & Organized Retail",
    year: "2002 - 2003",
    category: "Indian Equities",
    difficulty: "Intermediate",
    tag: "Unorganized to Organized Shift",
    summary: "Rakesh Jhunjhunwala backed Titan's Tanishq brand when Wall Street feared debt and jewelry retail execution risks.",
    companyBackground: "Titan, established in 1984 as a joint venture between the Tata Group and TIDCO, dominated the Indian quartz watch market. In the late 1990s, Titan launched Tanishq, pioneering hallmarked organized jewelry retail in India. However, initial international expansion failures and high working capital debt depressed the share price.",
    businessModel: "Transitioning India's unorganized gold market (98% market share held by local jewellers) to trusted organized retail with standardized purity, transparent pricing, and design-led branding.",
    investmentOpportunity: "In 2002-2003, Titan's stock traded around ₹3 to ₹5 per share (adjusted). The market viewed Tanishq as a cash drain. Jhunjhunwala realized Tanishq had reached cash breakeven and Indian gold buying was at an inflection point toward trusted organized brands.",
    imageSrc: "https://img.b2bpic.net/free-photo/abstract-blur-bokeh-defocused-shopping-mall-interior-department-store_1203-9449.jpg",
    imageAlt: "Abstract blur and bokeh defocused shopping mall interior of department store",
    deepDiveImageSrc: "photo://organized retail jewelry showroom interior with luxury gold displays",
    deepDiveImageAlt: "Organized retail jewelry showroom interior with luxury gold displays",
    strategyImageSrc: "photo://stock market chart with exponential growth trajectory and investor notes",
    strategyImageAlt: "Stock market chart with exponential growth trajectory and investor notes",
    keyFinancials: [
      { label: "Market Capitalisation", value: "₹250 Crore" },
      { label: "Share Price (Adjusted)", value: "₹3.50" },
      { label: "Organized Retail Share", value: "< 2% in India" },
      { label: "Tanishq Revenue Growth", value: "+35% YoY" }
    ],
    pitchPrompt: "Would you allocate 10% of your portfolio to Titan at ₹3.50/share while the broader market fears balance sheet leverage?",
    decisionOptions: [
      {
        id: "opt-1",
        label: "Aggressive Buy (10% Allocation)",
        description: "High conviction in Tanishq organized jewelry shift despite temporary debt."
      },
      {
        id: "opt-2",
        label: "Pass Decision",
        description: "Avoid due to working capital intensity and volatile gold prices."
      },
      {
        id: "opt-3",
        label: "Wait & See",
        description: "Wait until debt is reduced by 50% before initiating a position."
      }
    ],
    documentedDecision: {
      investor: "Rakesh Jhunjhunwala",
      investorRole: "Rare Enterprises",
      investorAction: "Rakesh Jhunjhunwala accumulated over 4.5 crore shares (approx 8-10% of Titan) at an average cost of ~₹3 per share between 2002 and 2003, investing approximately ₹15-20 Crore of capital.",
      companyOutcome: "Tanishq grew into India's premier jewelry brand, generating over 85% of Titan's revenues. Titan's market cap exploded from ₹250 Cr to over ₹3,00,000 Cr. Jhunjhunwala's investment grew to over ₹10,000 Crore, yielding over 1,000x returns.",
      returnSummary: "1,000x Return (₹15 Cr invested turned into ₹10,000+ Cr)",
      lessons: [
        "Spot structural shifts from unorganized to organized markets early.",
        "When a great brand suffers temporary balance sheet friction, evaluate earnings power rather than trailing debt.",
        "Hold high-conviction compounders across market cycles for decades."
      ]
    }
  },
  {
    id: "coca-cola-warren-buffett",
    title: "The Coca-Cola Co. — Global Brand Moat",
    investor: "Warren Buffett",
    investorRole: "Berkshire Hathaway",
    company: "The Coca-Cola Company",
    sector: "Consumer Beverages",
    year: "1988",
    category: "Global Equities",
    difficulty: "Beginner",
    tag: "Pricing Power & ROIC",
    summary: "Buffett deployed over $1 Billion into Coca-Cola following the 1987 crash, capitalizing on an unmatched global distribution moat.",
    companyBackground: "Founded in 1892, Coca-Cola dominated global non-alcoholic beverage sales. Following the 1987 Black Monday market crash and consumer missteps like 'New Coke' in 1985, Wall Street was skeptical about growth ceilings in North America.",
    businessModel: "High-margin concentrate sales to bottling partners who handle capital-intensive bottling and distribution, allowing Coca-Cola to generate high returns on invested capital (ROIC) with minimal reinvestment.",
    investmentOpportunity: "Coke traded at a P/E of 15x earnings, generating an extraordinary 31% return on equity. Global unit volume was accelerating in Europe, Latin America, and Asia.",
    imageSrc: "https://img.b2bpic.net/free-photo/abstract-blur-bokeh-defocused-shopping-mall-interior-department-store_1203-9449.jpg",
    imageAlt: "Classic Coca-Cola glass bottles",
    deepDiveImageSrc: "photo://global beverage bottling manufacturing plant conveyor line",
    deepDiveImageAlt: "Global beverage bottling manufacturing plant conveyor line",
    strategyImageSrc: "photo://warren buffett style financial balance sheet analysis with compounding returns",
    strategyImageAlt: "Warren Buffett style financial balance sheet analysis with compounding returns",
    keyFinancials: [
      { label: "P/E Ratio", value: "15.2x" },
      { label: "Return on Equity (ROE)", value: "31%" },
      { label: "Dividend Yield", value: "3.4%" },
      { label: "Global Market Share", value: "48%" }
    ],
    pitchPrompt: "Would you deploy over 20% of Berkshire Hathaway's total cash into Coca-Cola stock after the 1987 market crash?",
    decisionOptions: [
      {
        id: "opt-1",
        label: "Concentrated Buy (20%+ Cash)",
        description: "Capitalize on low P/E valuation and unmatched global brand pricing power."
      },
      {
        id: "opt-2",
        label: "Pass Decision",
        description: "Soda market maturity in North America limits future expansion."
      },
      {
        id: "opt-3",
        label: "Small Allocation (3-5%)",
        description: "Invest moderately to maintain liquidity for distress debt deals."
      }
    ],
    documentedDecision: {
      investor: "Warren Buffett",
      investorRole: "Berkshire Hathaway",
      investorAction: "Buffett purchased $1.02 Billion worth of Coca-Cola stock between 1988 and 1989, acquiring 7% of the entire company—making it Berkshire's single largest holding at the time.",
      companyOutcome: "Coca-Cola expanded aggressively worldwide. By 2026, Berkshire's $1.02B investment is worth over $25 Billion, and Berkshire collects over $700 Million annually in cash dividends alone (a 70%+ annual dividend yield on original cost).",
      returnSummary: "25x Capital Return + 70% Annual Dividend Yield on Cost",
      lessons: [
        "Unbeatable consumer brand moats provide inherent inflation protection.",
        "High return on invested capital enables cash compounding without heavy debt.",
        "When a world-class business trades at a reasonable price, buy with conviction."
      ]
    }
  },
  {
    id: "sees-candies-charlie-munger",
    title: "See's Candies — The Economic Moat Catalyst",
    investor: "Charlie Munger",
    investorRole: "Berkshire Hathaway",
    company: "See's Candies",
    sector: "Confectionery Retail",
    year: "1972",
    category: "Global Equities",
    difficulty: "Intermediate",
    tag: "Pricing Power & Low Capital Intensity",
    summary: "Charlie Munger convinced Warren Buffett to pay 3x book value for a regional candy company, shifting Berkshire's strategy to quality moats.",
    companyBackground: "Founded in 1921 in California, See's Candies was a beloved boxed chocolate maker with intense customer devotion in the western United States.",
    businessModel: "Vertically integrated retail store chain selling premium chocolates, experiencing huge seasonal cash flows around Christmas and Valentine's Day.",
    investmentOpportunity: "The See family offered the company for $30M. See's earned $4.2M pre-tax profit on just $8M of net tangible assets. Munger realized customers would accept price increases every year without switching brands.",
    imageSrc: "https://img.b2bpic.net/free-photo/valentine-s-chocolate-box_23-2151939207.jpg",
    imageAlt: "Valentines chocolate box",
    deepDiveImageSrc: "photo://gourmet chocolate gift box and confectionary shop front",
    deepDiveImageAlt: "Gourmet chocolate gift box and confectionary shop front",
    strategyImageSrc: "photo://economic moat and pricing power business strategy diagram",
    strategyImageAlt: "Economic moat and pricing power business strategy diagram",
    keyFinancials: [
      { label: "Acquisition Price", value: "$25 Million" },
      { label: "Pre-Tax Profit", value: "$4.2 Million" },
      { label: "Net Tangible Assets", value: "$8.0 Million" },
      { label: "Pre-Tax ROIC", value: "52.5%" }
    ],
    pitchPrompt: "Will you abandon strict Graham 'cigar butt' rules and pay $25M (3.1x net assets) for See's Candies?",
    decisionOptions: [
      {
        id: "opt-1",
        label: "Acquire 100% at $25M",
        description: "Pay premium for pricing power and minimal capital reinvestment requirements."
      },
      {
        id: "opt-2",
        label: "Pass Decision",
        description: "Refuse to pay over 1.5x tangible book value per Benjamin Graham principles."
      },
      {
        id: "opt-3",
        label: "Lowball Offer ($15M)",
        description: "Cap the bid at 2x net assets to preserve traditional deep-value margin of safety."
      }
    ],
    documentedDecision: {
      investor: "Charlie Munger & Warren Buffett",
      investorRole: "Berkshire Hathaway",
      investorAction: "Munger persuaded Buffett to buy 100% of See's Candies for $25 Million in 1972, despite it trading far above tangible asset value.",
      companyOutcome: "See's Candies generated over $2.0 Billion in cumulative pre-tax profits for Berkshire while requiring only $40 Million in total reinvested capital. These cash flows funded Berkshire's purchases of GEICO and Coca-Cola.",
      returnSummary: "$2.0 Billion Cash Generated on $25M Investment",
      lessons: [
        "A great business at a fair price is vastly superior to a fair business at a great price.",
        "Pricing power is the single most important metric in determining a company's economic moat.",
        "Low capital intensity frees cash for high-return reinvestment elsewhere."
      ]
    }
  },
  {
    id: "dunkin-donuts-peter-lynch",
    title: "Dunkin' Donuts — Practical Scuttlebutt & Unit Economics",
    investor: "Peter Lynch",
    investorRole: "Fidelity Magellan Fund",
    company: "Dunkin' Donuts",
    sector: "QSR & Food Service",
    year: "1982",
    category: "Global Equities",
    difficulty: "Beginner",
    tag: "Scuttlebutt & Unit Payback",
    summary: "Peter Lynch observed long morning queues at local coffee shops and analyzed unit economics before Wall Street caught on.",
    companyBackground: "Dunkin' Donuts was a regional New England coffee and donut store chain expanding across North America in the early 1980s.",
    businessModel: "Franchise-led growth model collecting initial franchise fees, ongoing gross sales royalties, and real estate rents with low corporate capital expenditures.",
    investmentOpportunity: "Lynch noticed local stores were packed every day at 6 AM. Store-level economics showed franchisees recovered their initial investment in under 3 years, driving franchisee expansion demand.",
    imageSrc: "https://img.b2bpic.net/free-photo/elevated-view-donuts-package-disposal-cup-blue-background_23-2147909467.jpg",
    imageAlt: "Elevated view of donuts; package and disposal cup on blue background",
    deepDiveImageSrc: "photo://fresh coffee and donuts breakfast quick service restaurant counter",
    deepDiveImageAlt: "Fresh coffee and donuts breakfast quick service restaurant counter",
    strategyImageSrc: "photo://peter lynch scuttlebutt retail store unit economics chart",
    strategyImageAlt: "Peter Lynch scuttlebutt retail store unit economics chart",
    keyFinancials: [
      { label: "P/E Ratio", value: "12x" },
      { label: "Same-Store Sales Growth", value: "+8.5% YoY" },
      { label: "Store Payback Period", value: "< 3 Years" },
      { label: "Franchise Royalty", value: "4.9%" }
    ],
    pitchPrompt: "Would you invest in Dunkin' Donuts based on personal customer observation and rapid store unit economics?",
    decisionOptions: [
      {
        id: "opt-1",
        label: "Buy Aggressively",
        description: "Capitalize on high-margin franchise royalties and store expansion."
      },
      {
        id: "opt-2",
        label: "Pass Decision",
        description: "Low entry barriers in fast-food coffee invite heavy competition."
      },
      {
        id: "opt-3",
        label: "Wait for National Saturation",
        description: "Wait until 5,000 stores are open before evaluating equity."
      }
    ],
    documentedDecision: {
      investor: "Peter Lynch",
      investorRole: "Fidelity Magellan Fund",
      investorAction: "Lynch accumulated a large position in Dunkin' Donuts for the Magellan Fund, buying at 12x P/E after conducting scuttlebutt field research and auditing franchisee store metrics.",
      companyOutcome: "Dunkin' Donuts expanded nationwide. The stock returned over 15x during Lynch's management, becoming one of his top-performing retail multi-baggers.",
      returnSummary: "15x Multi-Bagger Growth",
      lessons: [
        "Everyday consumer observations ('Scuttlebutt') spot winning brands before financial statements.",
        "Unit economics and store payback periods predict national scalability.",
        "Franchise business models scale rapidly without balance sheet debt."
      ]
    }
  },
  {
    id: "northern-pipeline-benjamin-graham",
    title: "Northern Pipeline — The Net-Net Asset Arbitrage",
    investor: "Benjamin Graham",
    investorRole: "Graham-Newman Corp",
    company: "Northern Pipeline Co.",
    sector: "Energy Infrastructure & Deep Value",
    year: "1926",
    category: "Deep Value",
    difficulty: "Advanced",
    tag: "Net-Current-Asset Value (NCAV)",
    summary: "Ben Graham discovered Northern Pipeline held $95/share in liquid railroad bonds while trading at $65, initiating a landmark proxy battle.",
    companyBackground: "Northern Pipeline was an oil transport pipeline operator created in the 1911 court-ordered breakup of John D. Rockefeller's Standard Oil trust.",
    businessModel: "Regulated pipeline transit charging fixed barrel fees to transport crude oil across Pennsylvania.",
    investmentOpportunity: "Northern Pipeline stock traded at $65 per share. Deep balance sheet analysis revealed Northern held $95 per share in liquid US Treasuries and railroad bonds tucked away in its balance sheet surplus that management refused to distribute.",
    imageSrc: "https://img.b2bpic.net/free-photo/portrait-oilfield-worker-standing-by-gas-pipe-construction-site_342744-364.jpg",
    imageAlt: "Portrait of an oilfield worker standing by gas pipe at construction site",
    deepDiveImageSrc: "photo://industrial energy infrastructure natural gas pipeline valves",
    deepDiveImageAlt: "Industrial energy infrastructure natural gas pipeline valves",
    strategyImageSrc: "photo://benjamin graham value investing financial audit spreadsheet",
    strategyImageAlt: "Benjamin Graham value investing financial audit spreadsheet",
    keyFinancials: [
      { label: "Stock Market Price", value: "$65 / Share" },
      { label: "Liquid Bonds Held", value: "$95 / Share" },
      { label: "Operating Income", value: "$6 / Share" },
      { label: "Net Asset Discount", value: "31.5%" }
    ],
    pitchPrompt: "Will you buy stock at $65 when liquid non-operating securities equal $95/share, even if management opposes liquidating them?",
    decisionOptions: [
      {
        id: "opt-1",
        label: "Buy & Conduct Proxy Campaign",
        description: "Acquire shares and push board for dividend distribution of non-operating bonds."
      },
      {
        id: "opt-2",
        label: "Pass Decision",
        description: "Entrenched management will never return cash to minority shareholders."
      },
      {
        id: "opt-3",
        label: "Passive Arbitrage",
        description: "Buy small stake and wait for management retirement."
      }
    ],
    documentedDecision: {
      investor: "Benjamin Graham",
      investorRole: "Graham Joint Account",
      investorAction: "Graham bought a substantial stake at $65/share, rallied fellow shareholders, launched a formal proxy contest, and won two seats on Northern's board of directors.",
      companyOutcome: "Graham forced management to pay a $70 per share cash/bond dividend distribution. Shareholders received more than 100% of their stock purchase price back in cash while retaining full equity in the ongoing pipeline operation.",
      returnSummary: "100%+ Cash Returned via Capital Reduction Dividend + Free Pipeline Business",
      lessons: [
        "Net-Current-Asset Value (NCAV) provides an undeniable mathematical margin of safety.",
        "Uncover hidden balance sheet assets that trailing earnings metrics ignore.",
        "Active shareholder governance can unlock trapped intrinsic value."
      ]
    }
  },
  {
    id: "dmart-radhakishan-damani",
    title: "Avenue Supermarts (D-Mart) — Operational Frugality",
    investor: "Radhakishan Damani",
    investorRole: "Founder & Master Investor",
    company: "Avenue Supermarts Ltd (D-Mart)",
    sector: "Grocery & Value Retail",
    year: "2002 - 2017",
    category: "Indian Equities",
    difficulty: "Intermediate",
    tag: "Everyday Low Price (EDLP) & Ownership Model",
    summary: "Radhakishan Damani built D-Mart on land ownership and 7-day supplier payments, creating India's most efficient retail chain.",
    companyBackground: "In 2002, ace investor Radhakishan Damani launched D-Mart's first supermarket in Powai, Mumbai, taking on established conglomerates like Future Group (Big Bazaar).",
    businessModel: "Everyday Low Price (EDLP) model. Owns store premises outright (85%+ stores owned) rather than renting. Pays suppliers in 7-10 days (vs industry 30-60 days) to earn 2-3% cash discounts passed directly to shoppers.",
    investmentOpportunity: "At its 2017 IPO at ₹299/share, D-Mart boasted industry-leading sales per square foot (₹31,000/sq ft) and near-zero net debt.",
    imageSrc: "https://img.b2bpic.net/free-photo/abstract-blur-supermarket_1339-5843.jpg",
    imageAlt: "abstract blur in supermarket",
    deepDiveImageSrc: "photo://modern discount supermarket aisle filled with shoppers",
    deepDiveImageAlt: "Modern discount supermarket aisle filled with shoppers",
    strategyImageSrc: "photo://everyday low price retail inventory cash flow velocity graph",
    strategyImageAlt: "Everyday low price retail inventory cash flow velocity graph",
    keyFinancials: [
      { label: "IPO Issue Price", value: "₹299" },
      { label: "Sales / Sq Ft", value: "₹31,000 (Highest in India)" },
      { label: "Store Ownership", value: "85% Owned Property" },
      { label: "Supplier Payable Cycle", value: "8 Days" }
    ],
    pitchPrompt: "Would you subscribe to D-Mart's IPO at ₹299 (50x P/E) based on its low-cost store ownership model?",
    decisionOptions: [
      {
        id: "opt-1",
        label: "Subscribe & Hold Long-Term",
        description: "Back Damani's store ownership model and superior cash velocity."
      },
      {
        id: "opt-2",
        label: "Pass Decision",
        description: "50x P/E is too expensive for physical grocery retail."
      },
      {
        id: "opt-3",
        label: "Flip on Listing Day",
        description: "Sell immediately upon listing for a quick 20-30% gain."
      }
    ],
    documentedDecision: {
      investor: "Radhakishan Damani",
      investorRole: "Founder & Investor",
      investorAction: "Damani maintained an 82% equity stake, eschewed expensive lease models, and listed D-Mart at ₹299. It surged 100% on listing day to ₹604. Damani held his core equity stake without selling.",
      companyOutcome: "D-Mart stock surged above ₹4,000/share, creating over ₹2.5 Lakh Crore in market valuation. D-Mart became India's most profitable grocery retailer.",
      returnSummary: "13x IPO Growth (₹299 to ₹4,000+)",
      lessons: [
        "Owning store real estate eliminates rent inflation risk.",
        "Ultra-fast vendor settlement creates structural supplier discounts that competitors cannot match.",
        "Disciplined owner-operators outperform aggressive debt-fueled competitors."
      ]
    }
  },
  {
    id: "atul-auto-vijay-kedia",
    title: "Atul Auto — The SMILE Small-Cap Turnaround",
    investor: "Vijay Kedia",
    investorRole: "Kedia Securities",
    company: "Atul Auto Ltd",
    sector: "Automotive & Commercial Vehicles",
    year: "2009",
    category: "Indian Equities",
    difficulty: "Advanced",
    tag: "SMILE Small-Cap Principle",
    summary: "Vijay Kedia identified a debt-free micro-cap 3-wheeler manufacturer at a ₹28 Crore valuation, riding a 40x multi-bagger surge.",
    companyBackground: "Atul Auto was a Rajkot-based manufacturer of 3-wheeler commercial auto-rickshaws, competing against giants like Bajaj Auto and Piaggio in rural markets.",
    businessModel: "Low-cost manufacturing of reliable diesel and CNG 3-wheelers for cargo freight and passenger mobility in tier-2 and tier-3 towns.",
    investmentOpportunity: "In 2009, Atul Auto had a market cap of under ₹28 Crore, a debt-free balance sheet, and new leadership expanding distribution across North & East India.",
    imageSrc: "https://img.b2bpic.net/free-photo/photo-automobile-production-line-modern-car-assembly-plant-modern-hightech-automotive-industry_645730-760.jpg",
    imageAlt: "Photo of automobile production line Modern car assembly plant Modern and hightech automotive industry",
    deepDiveImageSrc: "photo://three wheeler auto rickshaw manufacturing assembly line",
    deepDiveImageAlt: "Three wheeler auto rickshaw manufacturing assembly line",
    strategyImageSrc: "photo://small cap turnaround financial stock growth chart",
    strategyImageAlt: "Small cap turnaround financial stock growth chart",
    keyFinancials: [
      { label: "Market Capitalisation", value: "₹28 Crore" },
      { label: "P/E Valuation", value: "4.5x" },
      { label: "Debt Status", value: "Zero Debt" },
      { label: "Revenue Growth", value: "+28% YoY" }
    ],
    pitchPrompt: "Would you invest 15% of your small-cap fund in a ₹28 Cr market cap 3-wheeler company competing against Bajaj Auto?",
    decisionOptions: [
      {
        id: "opt-1",
        label: "Buy Multi-Bagger Position",
        description: "Debt-free micro-cap expanding geographic footprint offers asymmetric upside."
      },
      {
        id: "opt-2",
        label: "Pass Decision",
        description: "Small player cannot withstand Bajaj Auto's distribution muscle."
      },
      {
        id: "opt-3",
        label: "Wait for ₹100 Cr Market Cap",
        description: "De-risk by waiting for institutional validation."
      }
    ],
    documentedDecision: {
      investor: "Vijay Kedia",
      investorRole: "Kedia Securities",
      investorAction: "Kedia applied his SMILE principle (Small cap, Medium business, Large market, Extra-large potential) and acquired over 10% equity stake in Atul Auto at an average price of ~₹10-12/share.",
      companyOutcome: "Atul Auto expanded revenues tenfold. The stock rocketed from ₹12 to over ₹500 per share, delivering a 40x+ return.",
      returnSummary: "40x Multi-Bagger Growth",
      lessons: [
        "Micro-caps with zero debt and expanding distribution offer huge asymmetric upside.",
        "Target niche regional leaders stealing market share from bloated incumbents.",
        "Hold micro-cap turnarounds through earnings compounding cycles."
      ]
    }
  },
  {
    id: "whatsapp-sequoia-capital",
    title: "WhatsApp — Lean Product & Viral Network Effects",
    investor: "Jim Goetz",
    investorRole: "Sequoia Capital",
    company: "WhatsApp Inc.",
    sector: "Mobile Software & VC",
    year: "2011 - 2014",
    category: "Venture Capital",
    difficulty: "Advanced",
    tag: "Ad-Free Lean Scaling",
    summary: "Sequoia Capital backed WhatsApp as the sole VC investor, putting $60M into a 55-person startup acquired for $19.3 Billion.",
    companyBackground: "Founded in 2009 by Jan Koum and Brian Acton, WhatsApp provided clean, ad-free instant messaging with strict user privacy.",
    businessModel: "Simple $0.99/year subscription model after 1 year free. No advertising, zero marketing spend, operating with just 55 engineers handling hundreds of millions of users.",
    investmentOpportunity: "In 2011, WhatsApp had 20 Million active users growing purely via viral word-of-mouth. The founders refused banner ads and demanded investor non-interference.",
    imageSrc: "https://img.b2bpic.net/free-photo/closeup-portrait-silly-beautiful-blond-european-woman-yellow-hoodie-smiling-mobile-phone-displ_1258-115978.jpg",
    imageAlt: "Closeup portrait silly beautiful blond european woman in yellow hoodie smiling at mobile phone displ",
    deepDiveImageSrc: "photo://mobile smartphone user typing instant messages with high engagement",
    deepDiveImageAlt: "Mobile smartphone user typing instant messages with high engagement",
    strategyImageSrc: "photo://venture capital tech startup valuation growth curve",
    strategyImageAlt: "Venture capital tech startup valuation growth curve",
    keyFinancials: [
      { label: "Active User Base (2011)", value: "20 Million" },
      { label: "Engineering Team Size", value: "55 Engineers" },
      { label: "Marketing Spend", value: "$0" },
      { label: "Series A Investment", value: "$8 Million" }
    ],
    pitchPrompt: "Will you lead an $8M Series A in an ad-free messaging app with no corporate ad monetization model?",
    decisionOptions: [
      {
        id: "opt-1",
        label: "Invest $8M Series A (Sole VC)",
        description: "Back unprecedented viral engagement and lean engineering efficiency."
      },
      {
        id: "opt-2",
        label: "Pass Decision",
        description: "Refusal to run targeted banner ads caps revenue growth."
      },
      {
        id: "opt-3",
        label: "Condition Investment on Ads",
        description: "Demand advertising monetization rights before releasing funds."
      }
    ],
    documentedDecision: {
      investor: "Jim Goetz",
      investorRole: "Sequoia Capital",
      investorAction: "Sequoia invested $8 Million in Series A (2011) and another $50 Million in Series B (2013), respecting the founders' ad-free pledge as sole institutional backer.",
      companyOutcome: "In 2014, Facebook acquired WhatsApp for $19.3 Billion in cash and stock. Sequoia's $60M investment returned $3.0 Billion—a 50x return and one of venture capital history's greatest exits.",
      returnSummary: "50x Return ($60M invested returned $3.0 Billion)",
      lessons: [
        "Uncompromising product simplicity creates unbeatable viral network effects.",
        "Lean engineering (55 engineers serving 450M users) creates extraordinary capital leverage.",
        "Respecting founder conviction unlocks exclusive investment partnerships."
      ]
    }
  }
];
