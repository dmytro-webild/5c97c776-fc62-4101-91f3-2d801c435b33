import HeroParticleTruck from "@/components/sections/hero/HeroParticleTruck";
import FeaturesExpandCards from "@/components/sections/features/FeaturesExpandCards";
import PricingTierCards from "@/components/sections/pricing/PricingTierCards";
import GalleryParticleYard from "@/components/sections/gallery/GalleryParticleYard";
import TestimonialParticleRoad from "@/components/sections/testimonial/TestimonialParticleRoad";
import FaqLimeAccordion from "@/components/sections/faq/FaqLimeAccordion";
import ContactDarkFormCardTerminal from "@/components/sections/contact/ContactDarkFormCardTerminal";
import ParticleYardStage from "@/components/kit/ParticleYardStage";
import LoaderNotchSplit from "@/components/loaders/LoaderNotchSplit";

export default function HomePage() {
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
          description="Master financial analysis, business valuation, and capital allocation through interactive real-world case simulations."
          primaryButton={{
            text: "Start learning",
            href: "#platform"
          }}
          secondaryButton={{
            text: "Explore cases",
            href: "#platform"
          }}
          introDelay={2.1}
        />
      </div>

      <div id="platform" data-webild-section="FeaturesExpandCards" data-webild-section-id="FeaturesExpandCards-1" data-section="platform" data-gallery>
        <FeaturesExpandCards
          label="Learning Path"
          title="A structured path to financial acumen"
          description="Move step by step from foundational statement analysis to managing simulated venture portfolios."
          items={[
            {
              label: "Level 1",
              title: "Foundations",
              description: "Master balance sheets, income statements, and core terminology without getting buried in financial jargon.",
              imageSrc: "https://img.b2bpic.net/free-vector/hand-drawn-school-infographic-elements-pack_23-2148773010.jpg",
              imageAlt: "Hand drawn school infographic elements pack",
              cta: {
                text: "Explore level",
                href: "#pricing"
              }
            },
            {
              label: "Level 2",
              title: "Deep Dive",
              description: "Interpret cash flow drivers, unit economics, and complex recurring revenue models with interactive case studies.",
              imageSrc: "https://img.b2bpic.net/free-photo/african-american-freelancer-working-from-home-using-financial-graphs_482257-119054.jpg",
              imageAlt: "African american freelancer working from home using financial graphs",
              cta: {
                text: "Explore level",
                href: "#pricing"
              }
            },
            {
              label: "Level 3",
              title: "Strategy",
              description: "Test deal structures, stress-test valuation risks, and manage simulated fund allocations under real-time market pressure.",
              imageSrc: "https://img.b2bpic.net/free-photo/japanese-subway-system-display-screen-passenger-information_23-2148954874.jpg",
              imageAlt: "Japanese subway system display screen for passenger information",
              cta: {
                text: "Explore level",
                href: "#pricing"
              }
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingTierCards" data-webild-section-id="PricingTierCards-1" data-section="pricing" data-gallery>
        <PricingTierCards
          title="Clear tiers for every stage of practice"
          items={[
            {
              label: "Starter",
              title: "Starter Practice",
              description: "Build core fundamentals with foundational simulation scenarios and structured mentor feedback.",
              price: "₹299",
              period: "per month",
              features: [
                "5 case pitches monthly",
                "2 mentor evaluations",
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
              description: "Expand your analysis capabilities with expanded portfolio options and deeper dashboard insights.",
              price: "₹699",
              period: "per month",
              features: [
                "10 case pitches monthly",
                "5 mentor evaluations",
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
              description: "Master high-stakes allocation with extensive simulation resources and top-tier mentorship.",
              price: "₹1,099",
              period: "per month",
              features: [
                "20 case pitches monthly",
                "Unlimited mentor feedback",
                "₹10 Lakh virtual wallet",
                "Advanced case access"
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

      <div id="work" data-webild-section="GalleryParticleYard" data-webild-section-id="GalleryParticleYard-1" data-section="work">
        <GalleryParticleYard
          label="Platform Impact"
          title="Built for rigorous analysis"
          description="Engineered to deliver realistic financial scenarios for students and finance professionals."
          items={[
            {
              value: 500,
              suffix: "+",
              label: "Interactive case studies"
            },
            {
              value: 100,
              suffix: "+",
              label: "Expert finance mentors"
            },
            {
              value: 10,
              suffix: "k+",
              label: "Active platform learners"
            },
            {
              value: 95,
              suffix: "%",
              label: "User satisfaction rate"
            }
          ]}
        />
      </div>

      <div id="testimonial-particle-road-1" data-webild-section="TestimonialParticleRoad" data-webild-section-id="TestimonialParticleRoad-1" data-section="testimonial-particle-road-1">
        <TestimonialParticleRoad
          label="Learner Story"
          quote="The interactive cases and market simulations helped me master valuation models with complete confidence."
          name="Caleb Hayes"
          role="Financial Analyst"
          company="Apex Capital"
          avatarSrc="https://img.b2bpic.net/free-photo/stylish-businessman-working-cafe-use-laptop_1157-33723.jpg"
        />
      </div>

      <div id="faq-lime-accordion-1" data-webild-section="FaqLimeAccordion" data-webild-section-id="FaqLimeAccordion-1" data-section="faq-lime-accordion-1">
        <FaqLimeAccordion
          label="Support"
          title="Frequently asked questions"
          description="Clear answers regarding platform mechanics, virtual wallets, and subscriptions."
          contactLabel="Need help?"
          contactTitle="Have questions about our interactive investment simulations?"
          contactButton={{
            text: "Get in touch",
            href: "#contact"
          }}
          items={[
            {
              title: "Is real money involved?",
              description: "No, this is a purely educational simulation platform using virtual funds."
            },
            {
              title: "Are these real historical cases?",
              description: "Yes, we use documented historical data to provide accurate learning insights."
            },
            {
              title: "Can I upgrade my plan later?",
              description: "Yes, you can upgrade your subscription at any time through your account settings."
            },
            {
              title: "How are virtual portfolio decisions evaluated?",
              description: "Your financial decisions are scored against historical benchmark performance and key risk metrics."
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
            "Immediate access to interactive simulation modules",
            "Tailored learning path for your career goals",
            "Dedicated support from financial education specialists"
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
