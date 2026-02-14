import Link from "next/link";
import dynamic from "next/dynamic";
// framer-motion is client-only; load client wrappers dynamically
import { PenSquare, KeyRound } from "lucide-react";

const DynamicLetterForm = dynamic(
  () => import("@/components/LetterForm").then((mod) => mod.LetterForm),
  { ssr: false },
);

const AnimatedSection = dynamic(
  () =>
    import("@/components/AnimatedSection").then((mod) => mod.AnimatedSection),
  { ssr: false },
);

const AnimatedButton = dynamic(
  () =>
    import("@/components/AnimatedSection").then((mod) => mod.AnimatedButton),
  { ssr: false },
);

export default function HomePage() {
  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
      <AnimatedSection
        className="flex-1 space-y-6"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <p className="text-xs uppercase tracking-[0.28em] text-cocoa-500/70">
          Digital Letter Vault
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-tight text-cocoa-600">
          A warm little corner
          <br />
          for the words you&apos;re keeping safe.
        </h1>
        <p className="text-sm sm:text-base text-cocoa-600/85 max-w-xl">
          Write letters for birthdays, quiet anniversaries, future versions of
          yourselves, or simple &ldquo;miss you&rdquo; moments. Each letter is
          tucked away behind a secret key only you know.
        </p>

        <div className="flex flex-wrap gap-3 mt-2">
          <Link href="/write">
            <AnimatedButton
              whileHover={{
                y: -2,
                boxShadow: "0 18px 35px rgba(52, 34, 20, 0.32)",
              }}
              whileTap={{ y: 0 }}
              className="inline-flex items-center gap-2 rounded-2xl bg-cocoa-600 text-cream-50 px-5 py-2.75 text-sm font-medium tracking-wide shadow-soft-card"
            >
              <PenSquare className="h-4 w-4" />
              <span>Write a letter</span>
            </AnimatedButton>
          </Link>

          <Link href="/unlock">
            <AnimatedButton
              whileHover={{
                y: -1,
                boxShadow: "0 16px 30px rgba(90, 70, 52, 0.28)",
              }}
              whileTap={{ y: 0 }}
              className="inline-flex items-center gap-2 rounded-2xl bg-cream-50 text-cocoa-600 px-5 py-2.75 text-sm font-medium tracking-wide border border-cream-300"
            >
              <KeyRound className="h-4 w-4" />
              <span>Unlock a letter</span>
            </AnimatedButton>
          </Link>
        </div>

        <div className="flex items-center gap-3 text-xs text-cocoa-500/80 pt-3">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-cream-100 border border-cream-300 text-[11px]">
            ✉️
          </span>
          <p>
            Letters are stored privately in your browser for now. You can later
            connect a real database for shared keepsakes.
          </p>
        </div>
      </AnimatedSection>

      <AnimatedSection
        className="flex-1 w-full max-w-md lg:max-w-none"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
      >
        <div className="paper-surface bg-gradient-to-br from-cream-50 via-cream-100 to-blush-200/50 p-6 sm:p-8">
          <div className="text-[11px] uppercase tracking-[0.26em] text-cocoa-500/80 mb-3 flex items-center justify-between">
            <span>Preview letter</span>
            <span className="text-cocoa-400/80">Secret key: warm-tea-123</span>
          </div>
          <div className="paper-surface bg-cream-50/90 border-cream-200 px-5 py-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-cocoa-500/70 mb-1.5">
              To read when you miss me
            </p>
            <p className="letter-body text-base max-h-52 overflow-hidden soft-scroll pr-1.5">
              Hi love,
              {"\n\n"}
              If you&apos;re reading this, it means we&apos;re apart for a
              little while. Close your eyes and remember the way we laugh
              together over the smallest, silliest things. Remember how safe it
              feels when we walk home side by side.
              {"\n\n"}
              I&apos;m proud of you. I&apos;m grateful for you. And no matter
              how far we are, a part of me is always sitting right next to you.
            </p>
          </div>
          {/* Client-only letter form (dynamic import to avoid server-only runtime issues) */}
          <div className="mt-4">
            <DynamicLetterForm onSubmit={() => { /* TODO: handle letter form submission */ }} />
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
