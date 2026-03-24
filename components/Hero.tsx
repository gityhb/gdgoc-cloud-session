import { Briefcase, GraduationCap } from "lucide-react";
import { portfolioData } from "@/lib/data";
import FadeInSection from "@/components/FadeInSection";

export default function Hero() {
  return (
    <FadeInSection className="section-card subtle-gradient p-6 sm:p-8">
      <p className="text-sm font-semibold tracking-wide text-amber-700">
        PERSONAL PORTFOLIO
      </p>
      <h1 className="mt-2 text-3xl font-bold leading-tight sm:text-4xl">
        {portfolioData.name}
      </h1>
      <p className="mt-3 text-base leading-relaxed text-[#5d4f43]">
        {portfolioData.tagline}
      </p>

      <div className="mt-5 flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:gap-5">
        <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2">
          <GraduationCap size={16} className="text-amber-700" />
          <span>{portfolioData.role}</span>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2">
          <Briefcase size={16} className="text-amber-700" />
          <span>{portfolioData.coreSkills.join(" / ")}</span>
        </div>
      </div>
    </FadeInSection>
  );
}
