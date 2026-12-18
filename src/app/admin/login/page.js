import Image from "next/image";
import LoginForm from "./LoginForm";

export const metadata = {
  title: "Admin Login | Vincitore Group",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-black-2 px-4">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center mb-8">
          <Image src="/vincitore-gold.png" alt="Vincitore Group" width={400} height={120} className="h-12 w-auto" />
          <p className="text-xs text-white/50 mt-3 tracking-widest uppercase">Admin Panel</p>
        </div>
        <LoginForm />
      </div>
    </main>
  );
}
