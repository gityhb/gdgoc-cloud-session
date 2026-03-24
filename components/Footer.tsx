import { Heart } from "lucide-react";
import { portfolioData } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="py-8 text-center text-sm text-[#6e5d4e]">
      <p className="inline-flex items-center gap-2">
        <Heart size={14} className="text-amber-700" />
        {portfolioData.name} Portfolio
      </p>
    </footer>
  );
}
