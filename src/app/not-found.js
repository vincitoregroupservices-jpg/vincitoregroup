import Link from "next/link";
import Button from "@/components/ui/Button/Button";

export const metadata = { title: "Page Not Found | Vincitore Group" };

export default function NotFound() {
  return (
    <main className="min-h-[70vh] bg-black-1 flex flex-col items-center justify-center gap-5 text-center px-5 pt-28 pb-10">
      <h1 className="text-4xl md:text-5xl text-gold">Page Not Found</h1>
      <p className="text-white text-lg">
        This page has moved or no longer exists.
      </p>
      <Link href="/projects">
        <Button text="Explore Projects" />
      </Link>
    </main>
  );
}
