import { profile } from "@/lib/profile";

export default function Footer() {
  return (
    <footer className="border-t hairline py-8">
      <div className="container-tight flex flex-col md:flex-row items-center justify-between gap-3">
        <p className="font-mono text-xs text-parchment-dim">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p className="font-mono text-xs text-parchment-dim">Built with Next.js, on a Tuesday.</p>
      </div>
    </footer>
  );
}
