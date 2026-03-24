export type ProjectItem = {
  title: string;
  description: string;
};

export type MovieItem = {
  title: string;
  imageUrl?: string;
};

export type BakerySpot = {
  area: string;
  xPercent: number;
  yPercent: number;
  bakeries: string[];
};

export const portfolioData = {
  name: "윤혜빈",
  tagline: "안녕하세요! 사용자 경험을 설계하는 웹 개발자 윤혜빈입니다.",
  role: "컴퓨터공학과 학생",
  coreSkills: ["React", "Spring Boot"],
  email: "yhb1131@gmail.com",
  projects: [
    {
      title: "FARMING",
      description: "실시간 농산물 직거래 웹사이트",
    },
    {
      title: "AI 이미지 분석",
      description:
        "제미나이 API를 이용하여 AI가 생성한 이미지인지 판별해주는 웹사이트",
    },
  ] as ProjectItem[],
  hobbies: {
    movies: [
      {
        title: "쉰들러 리스트",
        // TODO: 원하시는 포스터 이미지 URL을 넣어 주세요.
        imageUrl: "",
      },
      {
        title: "줄무늬 파자마를 입은 소년",
        // TODO: 원하시는 포스터 이미지 URL을 넣어 주세요.
        imageUrl: "",
      },
    ] as MovieItem[],
    bakerySpots: [
      {
        area: "건대입구",
        xPercent: 56,
        yPercent: 46,
        bakeries: ["스택베이커리"],
      },
      {
        area: "망원동",
        xPercent: 43,
        yPercent: 40,
        bakeries: ["브릭베이글", "밀로밀", "구미가당"],
      },
    ] as BakerySpot[],
  },
};
