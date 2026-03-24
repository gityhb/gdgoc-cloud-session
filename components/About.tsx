import { Mail } from "lucide-react";
import { portfolioData } from "@/lib/data";
import FadeInSection from "@/components/FadeInSection";

export default function About() {
  return (
    <FadeInSection className="section-card p-6 sm:p-8">
      <h2 className="text-xl font-semibold">About Me</h2>
      <p className="mt-3 text-sm leading-7 text-[#66584b] sm:text-base">
        사용자의 문제를 빠르게 이해하고, 보기 쉬운 화면과 명확한 인터랙션으로
        풀어내는 것을 좋아합니다. 프론트엔드 중심으로 프로젝트를 만들며 지속적으로
        웹 경험을 개선하고 있습니다.
      </p>

      <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm">
        <Mail size={16} className="text-amber-700" />
        <a href={`mailto:${portfolioData.email}`} className="hover:underline">
          {portfolioData.email}
        </a>
      </div>
    </FadeInSection>
  );
}
