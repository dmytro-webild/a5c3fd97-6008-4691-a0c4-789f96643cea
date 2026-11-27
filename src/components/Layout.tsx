import { Outlet } from "react-router-dom";
import NavbarDrift from "@/components/navbars/NavbarDrift";
import FooterDrift from "@/components/sections/footer/FooterDrift";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarDrift
          brand="Elite Web"
          navItems={[
            {
              name: "Acasă",
              href: "#home"
            },
            {
              name: "Despre noi",
              href: "#about"
            },
            {
              name: "Portofoliu",
              href: "#model"
            },
            {
              name: "Pachete",
              href: "#pricing"
            },
            {
              name: "Întrebări",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Solicită ofertă",
            href: "mailto:behmu2003@gmail.com"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterDrift
          brand="Elite Web"
          note="Agenție de web design de elită. Transformăm viziunea brandului tău în experiențe digitale 3D interactive, concepute pentru a converti."
          columns={[
            {
              title: "Companie",
              links: [
                {
                  text: "Despre noi",
                  href: "#about"
                },
                {
                  text: "Portofoliu",
                  href: "#model"
                },
                {
                  text: "Proces de lucru",
                  href: "#process"
                },
                {
                  text: "Testimoniale",
                  href: "#testimonial"
                }
              ]
            },
            {
              title: "Servicii & Prețuri",
              links: [
                {
                  text: "Web Design 3D",
                  href: "#home"
                },
                {
                  text: "Pachete servicii",
                  href: "#pricing"
                },
                {
                  text: "Optimizare SEO",
                  href: "#home"
                },
                {
                  text: "Întrebări frecvente",
                  href: "#faq"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "behmu2003@gmail.com",
                  href: "mailto:behmu2003@gmail.com"
                },
                {
                  text: "Str. Nicolae Caramfil 74, București",
                  href: "#contact"
                },
                {
                  text: "Solicită o ofertă",
                  href: "mailto:behmu2003@gmail.com"
                }
              ]
            }
          ]}
          copyright="© 2026 Elite Web. Toate drepturile rezervate."
        />
      </footer>
    </div>
  );
}
