import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Phone } from "lucide-react";
import { SITE } from "@/lib/site";

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname, hash]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      {/* Mobile sticky call button */}
      <a
        href={SITE.phoneHref}
        onClick={() => {
          try { (window as any).dataLayer?.push?.({ event: "phone_click", source: "sticky_mobile" }); } catch {}
        }}
        className="lg:hidden fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-accent text-accent-foreground font-semibold shadow-elevated"
        aria-label={`Call ${SITE.phone}`}
      >
        <Phone className="w-4 h-4" /> Call us
      </a>
    </div>
  );
};
