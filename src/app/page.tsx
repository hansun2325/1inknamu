import Image from "next/image";
import LinkCard from "@/components/LinkCard";
import ThemeToggle from "@/components/ThemeToggle";
import { links, profile } from "@/data/profile";

// wireframe.png 구조: 원형 프로필 사진 → 이름 → 한 줄 소개 → 링크 카드 세로 목록
export default function Home() {
  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-md flex-col items-center px-6 pb-12 pt-16">
      <div className="absolute right-5 top-5">
        <ThemeToggle />
      </div>

      {/* 원형 프로필 사진 */}
      <Image
        src={profile.image}
        alt={`${profile.name} 프로필 사진`}
        width={144}
        height={144}
        priority
        unoptimized={profile.image.endsWith(".svg")}
        className="h-36 w-36 rounded-full object-cover shadow-md ring-4 ring-white dark:ring-neutral-800"
      />

      {/* 이름 */}
      <h1 className="mt-6 text-2xl font-bold">{profile.name}</h1>

      {/* 한 줄 소개 */}
      <p className="mt-2 text-neutral-600 dark:text-neutral-400">{profile.bio}</p>

      {/* 링크 카드 목록 */}
      <ul className="mt-10 flex w-full flex-col gap-4">
        {links.map((link) => (
          <li key={link.id}>
            <LinkCard link={link} />
          </li>
        ))}
      </ul>
    </main>
  );
}
