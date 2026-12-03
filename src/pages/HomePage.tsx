import { useState } from "react";
import HeroParticleTruck from "@/components/sections/hero/HeroParticleTruck";
import FeaturesExpandCards from "@/components/sections/features/FeaturesExpandCards";
import PricingTierCards from "@/components/sections/pricing/PricingTierCards";
import GalleryParticleYard from "@/components/sections/gallery/GalleryParticleYard";
import FaqLimeAccordion from "@/components/sections/faq/FaqLimeAccordion";
import ContactDarkFormCardTerminal from "@/components/sections/contact/ContactDarkFormCardTerminal";
import InvestmentCaseLibrary from "@/components/sections/cases/InvestmentCaseLibrary";
import ParticleYardStage from "@/components/kit/ParticleYardStage";
import LoaderNotchSplit from "@/components/loaders/LoaderNotchSplit";

export default function HomePage() {
  const [hasCompletedTrial, setHasCompletedTrial] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("investor_lab_trial_done") === "true";
    }
    return false;
  });

  const scrollToPricing = () => {
    setHasCompletedTrial(true);
    setTimeout(() => {
      const el = document.getElementById("pricing");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }, 50);
  };

  const handleTrialCompleted = () => {
    setHasCompletedTrial(true);
  };

  return (
    <>
      <ParticleYardStage
        introDelay={2.1}
        variant="finance"
      />

      <LoaderNotchSplit
        brand="Investor Lab"
      />

      <div id="home" data-webild-section="HeroParticleTruck" data-webild-section-id="HeroParticleTruck-1" data-section="home" data-scene>
        <HeroParticleTruck
          label="Investing Simulator"
          title="Think like an investor."
          description="Master financial analysis, business valuation, and capital allocation through interactive real-world case simulations with legendary master investors."
          primaryButton={{
            text: "Start Free Pitch",
            href: "#cases"
          }}
          secondaryButton={{
            text: "Explore Case Library",
            href: "#cases"
          }}
          introDelay={2.1}
        />
      </div>

      <div id="cases" data-webild-section="InvestmentCaseLibrary" data-webild-section-id="InvestmentCaseLibrary-1" data-section="cases">
        <InvestmentCaseLibrary
          onRequireSubscription={scrollToPricing}
          onTrialCompleted={handleTrialCompleted}
        />
      </div>

      <div id="platform" data-webild-section="FeaturesExpandCards" data-webild-section-id="FeaturesExpandCards-1" data-section="platform" data-gallery>
        <FeaturesExpandCards
          label="Learning Path"
          title="A structured path to financial acumen"
          description="Move step by step from foundational statement analysis to evaluating high-stakes master investor decisions."
          items={[
            {
              label: "Level 1",
              title: "Foundations",
              description: "Master balance sheets, income statements, and valuation metrics using documented Indian and global company case studies.",
              imageSrc: "https://img.b2bpic.net/free-vector/hand-drawn-school-infographic-elements-pack_23-2148773010.jpg",
              imageAlt: "Hand drawn school infographic elements pack",
              cta: {
                text: "Try free pitch",
                href: "#case-library"
              }
            },
            {
              label: "Level 2",
              title: "Deep Dive",
              description: "Analyze unit economics, cash flow drivers, and economic moats alongside documented moves by Warren Buffett and Charlie Munger.",
              imageSrc: "https://img.b2bpic.net/free-photo/african-american-freelancer-working-from-home-using-financial-graphs_482257-119054.jpg",
              imageAlt: "African american freelancer working from home using financial graphs",
              cta: {
                text: "Try free pitch",
                href: "#case-library"
              }
            },
            {
              label: "Level 3",
              title: "Strategy",
              description: "Formulate capital allocations for Indian equities, small-cap turnarounds, and venture capital rounds backed by Sequoia Capital.",
              imageSrc: "https://img.b2bpic.net/free-photo/japanese-subway-system-display-screen-passenger-information_23-2148954874.jpg",
              imageAlt: "Japanese subway system display screen for passenger information",
              cta: {
                text: "Try free pitch",
                href: "#case-library"
              }
            }
          ]}
        />
      </div>

      {hasCompletedTrial && (
        <div id="pricing" data-webild-section="PricingTierCards" data-webild-section-id="PricingTierCards-1" data-section="pricing" data-gallery>
          <PricingTierCards
            title="Subscription plans unlock the full 25+ Case Library"
            items={[
              {
                label: "Starter",
                title: "Starter Practice",
                description: "Build core fundamentals with foundational simulation scenarios and historical investor reveals after your free trial.",
                price: "₹299",
                period: "per month",
                features: [
                  "1 Free Trial Pitch included",
                  "5 case pitches monthly",
                  "Full historical decision reveals",
                  "₹1 Lakh virtual wallet"
                ],
                imageSrc: "https://img.b2bpic.net/free-photo/view-from-office-supplies-white-working-table-background_1421-588.jpg",
                imageAlt: "View from above of office supplies on a white working table background.",
                cta: {
                  text: "Select Starter",
                  href: "#contact"
                }
              },
              {
                label: "Pro",
                title: "Pro Analyst",
                description: "Expand your analysis capabilities with expanded case library options and deep investor outcome breakdowns.",
                price: "₹699",
                period: "per month",
                features: [
                  "15 case pitches monthly",
                  "Deep investor outcome breakdowns",
                  "₹3 Lakh virtual wallet",
                  "Full dashboard access"
                ],
                imageSrc: "https://img.b2bpic.net/free-photo/top-view-desk-concept-with-clipboard_23-2148236839.jpg",
                imageAlt: "Top view desk concept with a clipboard",
                cta: {
                  text: "Select Pro",
                  href: "#contact"
                }
              },
              {
                label: "Elite",
                title: "Elite Investor",
                description: "Master high-stakes capital allocation with unlimited documented case library access and strategy files.",
                price: "₹1,099",
                period: "per month",
                features: [
                  "Unlimited case pitches monthly",
                  "Complete investor strategy case files",
                  "₹10 Lakh virtual wallet",
                  "Priority access to new cases"
                ],
                imageSrc: "https://img.b2bpic.net/free-photo/public-examination-preparation-concept_23-2149369904.jpg",
                imageAlt: "Public examination preparation concept",
                cta: {
                  text: "Select Elite",
                  href: "#contact"
                }
              }
            ]}
          />
        </div>
      )}

      <div id="work" data-webild-section="GalleryParticleYard" data-webild-section-id="GalleryParticleYard-1" data-section="work">
        <GalleryParticleYard
          label="Platform Impact"
          title="Built for rigorous analysis"
          description="Engineered to deliver authentic historical financial scenarios for students and finance professionals."
          items={[
            {
              value: 500,
              suffix: "+",
              label: "Interactive case studies"
            },
            {
              value: 8,
              suffix: "+",
              label: "Documented master investors"
            },
            {
              value: 10,
              suffix: "k+",
              label: "Active platform learners"
            },
            {
              value: 95,
              suffix: "%",
              label: "Learner satisfaction rate"
            }
          ]}
        />
      </div>

      <div id="faq-lime-accordion-1" data-webild-section="FaqLimeAccordion" data-webild-section-id="FaqLimeAccordion-1" data-section="faq-lime-accordion-1">
        <FaqLimeAccordion
          label="Support"
          title="Frequently asked questions"
          description="Clear answers regarding platform mechanics, virtual wallets, free trial pitches, and subscriptions."
          contactLabel="Need help?"
          contactTitle="Have questions about our interactive investment simulations?"
          contactButton={{
            text: "Get in touch",
            href: "#contact"
          }}
          items={[
            {
              title: "How does the free trial pitch work?",
              description: "Every new user is allowed to complete 1 full investment pitch for free. You will analyze the company background, business model, and metrics, submit your pitch, and reveal the documented decision of the master investor. Subscription plans are displayed after completing your trial pitch."
            },
            {
              title: "Are these real historical investment cases?",
              description: "Yes! All cases are based on documented historical investments involving Rakesh Jhunjhunwala, Warren Buffett, Charlie Munger, Peter Lynch, Benjamin Graham, Radhakishan Damani, Vijay Kedia, and Sequoia Capital."
            },
            {
              title: "Is real money involved?",
              description: "No, this is a purely educational simulation platform using virtual funds to test your decision-making."
            },
            {
              title: "How are investment pitches evaluated?",
              description: "Rather than simulated ratings, your pitch is compared against the actual documented historical actions, company outcomes, and key lessons of legendary master investors under the phrasing: 'Learn What the Big Investors Did When They Faced This Decision'."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactDarkFormCardTerminal" data-webild-section-id="ContactDarkFormCardTerminal-1" data-section="contact">
        <ContactDarkFormCardTerminal
          label="Ready to Start?"
          title="Master financial analysis with interactive simulations"
          description="Join Investor Lab today and start mastering business evaluation and capital decisions."
          itemsTitle="What to expect next"
          items={[
            "1 Free Trial Pitch to test your investment skills",
            "Access to documented master investor decision reveals",
            "Tailored learning path for your finance career goals"
          ]}
          note="No real capital required"
          topics={[
            "Platform onboarding",
            "Team subscription",
            "Case study inquiry",
            "General support"
          ]}
          submitText="Submit inquiry"
          labels={{
            name: "Full name",
            role: "Your role",
            phone: "Phone number",
            email: "Email address",
            company: "Organization or University",
            topic: "Inquiry category"
          }}
          placeholders={{
            name: "Liam Barnes",
            role: "Financial Analyst / Student",
            phone: "+91 80 4910 2800",
            email: "support@investorlab.io",
            company: "Your institution",
            topic: "Select a topic"
          }}
          successText="Thank you. Our team will contact you within one business day."
          sendingText="Sending..."
          errorText="Message failed to send. Please try again."
        />
      </div>
    </>
  );
}
