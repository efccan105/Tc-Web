import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/tc/Nav";
import { Hero } from "@/components/tc/Hero";
import { WhyUs } from "@/components/tc/WhyUs";
import { Industries } from "@/components/tc/Industries";
import { FAQ } from "@/components/tc/FAQ";
import { CTABand } from "@/components/tc/CTABand";
import { Footer } from "@/components/tc/Footer";
import { ScrollProgress } from "@/components/tc/ScrollProgress";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TC Web — Websites, Chatbots & Automation" },
      { name: "description", content: "TC Web builds professional websites, AI chatbots and automation for businesses that want to be taken seriously online." },
      { property: "og:title", content: "TC Web — Websites, Chatbots & Automation" },
      { property: "og:description", content: "Custom websites, AI chatbots and automation for restaurants, cafés, gyms, coaches and companies." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://tc-web-digital.vercel.app/" },
    ],
    links: [{ rel: "canonical", href: "https://tc-web-digital.vercel.app/" }],
  }),
  component: Home,
});

function Home() {
  return (
    <main className="bg-background page-in">
      <ScrollProgress />
      <Nav />
      <Hero />
      <WhyUs />
      <Industries />
      <FAQ />
      <CTABand />
      <Footer />
    </main>
  );
}
