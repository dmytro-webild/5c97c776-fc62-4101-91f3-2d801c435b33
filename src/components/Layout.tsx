import { Outlet, useLocation } from "react-router-dom";
import NavbarGlassPlate from "@/components/navbars/NavbarGlassPlate";
import FooterNotchReveal from "@/components/sections/footer/FooterNotchReveal";
import AIChatbotFloating from "@/components/chatbot/AIChatbotFloating";

export default function Layout() {
  const location = useLocation();
  const isHomePage = location.pathname === "/" || location.pathname === "/index.html";

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="lime" data-card="filled" data-pattern="grid">
      {isHomePage && (
        <header data-webild-section="Header">
          <NavbarGlassPlate
            brand="Investor Lab"
            navItems={[
              {
                name: "Dashboard",
                href: "/dashboard"
              },
              {
                name: "Case Library",
                href: "/#cases"
              },
              {
                name: "Learning Path",
                href: "/#platform"
              },
              {
                name: "Pricing",
                href: "/#pricing"
              },
              {
                name: "Track Record",
                href: "/#work"
              },
              {
                name: "FAQ",
                href: "/#faq-lime-accordion-1"
              }
            ]}
            primaryButton={{
              text: "Start Free Pitch",
              href: "/#cases"
            }}
            secondaryButton={{
              text: "Contact Us",
              href: "/#contact"
            }}
          />
        </header>
      )}
      <main className="flex-grow" data-button="lime" data-card="filled" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterNotchReveal
          brand="Investor Lab"
          note="Master business evaluation and interactive capital decision-making through documented real-world case simulations."
          columns={[
            {
              title: "Platform",
              links: [
                {
                  text: "Analyst Dashboard",
                  href: "/dashboard"
                },
                {
                  text: "Case Library",
                  href: "/#cases"
                },
                {
                  text: "Learning Path",
                  href: "/#platform"
                },
                {
                  text: "Pricing Tiers",
                  href: "/#pricing"
                },
                {
                  text: "Platform Stats",
                  href: "/#work"
                }
              ]
            },
            {
              title: "Support & Resources",
              links: [
                {
                  text: "Help Centre",
                  href: "/#faq-lime-accordion-1"
                },
                {
                  text: "Contact Support",
                  href: "mailto:support@investorlab.io"
                }
              ]
            }
          ]}
          socials={[
            {
              text: "LinkedIn",
              href: "#"
            },
            {
              text: "YouTube",
              href: "#"
            }
          ]}
          copyright="© 2026 Investor Lab. All rights reserved."
          legal="Privacy policy, Terms of service"
        />
      </footer>

      {/* Floating AI Educational Chatbot rendered on all pages */}
      <AIChatbotFloating />
    </div>
  );
}
