import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-sand/70 bg-moss-deep text-cream">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <div>
          <p className="font-display text-3xl font-semibold">Help Chai Heal</p>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-cream/75">
            Every share and every rupee brings her closer to recovery. Keep her
            in your prayers.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-cream/80">
          <Link href="/" className="hover:text-cream">
            Home
          </Link>
          <Link href="/story" className="hover:text-cream">
            Her Story
          </Link>
          <Link href="/#donate" className="hover:text-cream">
            Donate
          </Link>
        </div>
      </div>
      <div className="border-t border-cream/10 px-5 py-4 text-center text-xs text-cream/50 sm:px-8">
        Made with love for Chai and her two little ones.
      </div>
    </footer>
  );
}
