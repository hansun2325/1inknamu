// 프로필과 링크 목록 (현재는 보여 주기용 더미 값).
// 진짜 내용은 이 파일만 고치면 페이지와 클릭 집계에 함께 반영됩니다.

export type LinkItem = {
  id: string; // 클릭 수 집계에 쓰는 고유 키 (바꾸면 기존 집계와 끊김)
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  image: string; // public/ 아래 경로
};

export const profile: Profile = {
  name: "김클로",
  bio: "세계 최강 바이브코더",
  image: "/profile-placeholder.svg",
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com/" },
  { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com/" },
  { id: "blog", title: "Blog", url: "https://example.com/" },
];
