import { Outlet } from "react-router-dom";
import NavbarFloatingPill from "@/components/navbars/NavbarFloatingPill";
import FooterTrayWordmark from "@/components/sections/footer/FooterTrayWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="pill" data-card="white" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarFloatingPill
          brand="10. СУ „Тодор Траянов“"
          navItems={[
            {
              name: "Начало",
              href: "#home"
            },
            {
              name: "За анкетата",
              href: "#about"
            },
            {
              name: "Формуляр",
              href: "#gallery-tilt-cards"
            },
            {
              name: "Статистика",
              href: "#metrics-tray-counters"
            },
            {
              name: "Въпроси",
              href: "#faq-tray-accordion-1"
            }
          ]}
          cta={{
            text: "Попълни анкетата",
            href: "#gallery-tilt-cards"
          }}
          introDelay={1.2}
        />
      </header>
      <main className="flex-grow" data-button="pill" data-card="white" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterTrayWordmark
          brand="10. СУ „Тодор Траянов“ - София"
          wordmark="10. СУ „Тодор Траянов“"
          columns={[
            {
              title: "Навигация",
              links: [
                {
                  text: "Начало",
                  href: "#home"
                },
                {
                  text: "За анкетата",
                  href: "#about"
                },
                {
                  text: "Попълни анкетата",
                  href: "#gallery-tilt-cards"
                },
                {
                  text: "Активност",
                  href: "#metrics-tray-counters"
                }
              ]
            },
            {
              title: "Информация",
              links: [
                {
                  text: "Въпроси и отговори",
                  href: "#faq-tray-accordion-1"
                },
                {
                  text: "Обхванати класове",
                  href: "#social-proof-logo-tray-1"
                },
                {
                  text: "Защита на данните",
                  href: "#about"
                }
              ]
            },
            {
              title: "Помощ",
              links: [
                {
                  text: "Технически въпроси",
                  href: "#contact-dark-form-card"
                },
                {
                  text: "Училищен екип",
                  href: "#contact-dark-form-card"
                },
                {
                  text: "Докладвай проблем",
                  href: "#contact-dark-form-card"
                }
              ]
            },
            {
              title: "Контакти",
              links: [
                {
                  text: "admin@10su.bg",
                  href: "mailto:admin@10su.bg"
                },
                {
                  text: "+359 2 974 3915",
                  href: "tel:+35929743915"
                },
                {
                  text: "ул. Христо Чернопеев 2, София",
                  href: "#contact-dark-form-card"
                }
              ]
            }
          ]}
          copyright="© 2026 10. СУ „Тодор Траянов“ - София. Всички права са запазени."
          topText="Към началото"
        />
      </footer>
    </div>
  );
}
