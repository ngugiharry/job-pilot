import { CTASection } from "@/components/home/CTASection";
import { Features } from "@/components/home/Features";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { SuccessStory } from "@/components/home/SuccessStory";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

const dividerClassName =
  "landing-divider mx-auto h-10 max-w-[1440px] border-x border-border bg-surface";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="pb-0">
        <Hero />
        <HowItWorks />
        <div className="px-4 sm:px-6 lg:px-8">
          <div className={dividerClassName} />
        </div>
        <Features />
        <div className="px-4 sm:px-6 lg:px-8">
          <div className={dividerClassName} />
        </div>
        <SuccessStory />
        <div className="px-4 sm:px-6 lg:px-8">
          <div className={dividerClassName} />
        </div>
        <CTASection />
      </main>
      <div className="px-4 sm:px-6 lg:px-8">
        <Footer />
      </div>
    </>
  );
}