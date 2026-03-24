import { Film, MapPin } from "lucide-react";
import { portfolioData } from "@/lib/data";
import FadeInSection from "@/components/FadeInSection";

export default function Hobbies() {
  return (
    <FadeInSection className="section-card p-6 sm:p-8">
      <h2 className="text-xl font-semibold">Hobbies</h2>

      <div className="mt-5">
        <div className="mb-3 flex items-center gap-2">
          <Film size={16} className="text-amber-700" />
          <h3 className="font-medium">영화보기</h3>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {portfolioData.hobbies.movies.map((movie) => (
            <article
              key={movie.title}
              className="overflow-hidden rounded-xl border border-[#eadfcf] bg-white"
            >
              {movie.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={movie.imageUrl}
                  alt={`${movie.title} 포스터`}
                  className="h-44 w-full object-cover"
                />
              ) : (
                <div className="flex h-44 items-center justify-center bg-[#f6ecdc] px-3 text-center text-xs text-[#7c6a58]">
                  {/* TODO: 여기에 영화 포스터 이미지를 넣어 주세요. */}
                  포스터 이미지 자리
                </div>
              )}
              <p className="p-3 text-sm font-medium">{movie.title}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <div className="mb-3 flex items-center gap-2">
          <MapPin size={16} className="text-amber-700" />
          <h3 className="font-medium">빵집찾기</h3>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-[#eadfcf] bg-[#fff5e7] p-3">
          {/* TODO: 서울시 지도 이미지를 배경으로 넣고 싶다면 아래 div 대신 img를 넣어 주세요. */}
          <div className="relative h-[260px] rounded-xl bg-[radial-gradient(circle_at_30%_20%,#fff0d3_0,#ffe9c2_35%,#fde3b9_100%)]">
            <p className="absolute left-3 top-3 text-xs text-[#8a7560]">
              서울시 지도 위에 마커를 올리는 영역
            </p>

            {portfolioData.hobbies.bakerySpots.map((spot) => (
              <div
                key={spot.area}
                className="group absolute"
                style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
              >
                <button
                  aria-label={`${spot.area} 빵집 보기`}
                  className="h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-amber-600 shadow-sm"
                />
                <div className="pointer-events-none absolute left-3 top-2 w-40 rounded-lg border border-[#eadfcf] bg-white p-3 opacity-0 shadow-md transition-opacity group-hover:opacity-100">
                  <p className="text-xs font-semibold text-[#5f4e3f]">
                    {spot.area}
                  </p>
                  <ul className="mt-2 space-y-1 text-xs text-[#6b5a4b]">
                    {spot.bakeries.map((bakery) => (
                      <li key={bakery}>- {bakery}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </FadeInSection>
  );
}
