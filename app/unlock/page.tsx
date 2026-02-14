"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronLeft, KeyRound, LockKeyhole } from "lucide-react";
import { useLetters } from "@/lib/useLetters";
import { LetterDisplay } from "@/components/LetterDisplay";

export default function UnlockPage() {
  const { hydrated, findBySecretCode } = useLetters();
  const [code, setCode] = useState("");
  const [submittedCode, setSubmittedCode] = useState("");
  const [status, setStatus] = useState<"idle" | "not-found" | "found">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    const found = findBySecretCode(code);
    setSubmittedCode(code);
    if (found) {
      setStatus("found");
    } else {
      setStatus("not-found");
    }
  };

  const letter =
    status === "found" && submittedCode
      ? findBySecretCode(submittedCode)
      : undefined;

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs text-cocoa-500/85 hover:text-cocoa-600"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          <span>Back to vault</span>
        </Link>
      </div>

      <motion.section
        className="paper-surface max-w-3xl w-full mx-auto p-6 sm:p-7 bg-gradient-to-br from-cream-50 via-cream-100 to-cream-200/50 space-y-4"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-2xl bg-cream-100 text-cocoa-600 shadow-sm">
            <KeyRound className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-serif tracking-tight text-cocoa-600">
              Unlock a letter
            </h1>
            <p className="text-xs text-cocoa-500/85 mt-1">
              Enter the secret key that was chosen when the letter was written.
              You&apos;ll know it when you see it.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-2 flex flex-col sm:flex-row gap-3 sm:items-end"
        >
          <div className="flex-1 space-y-1.5">
            <label className="text-[11px] uppercase tracking-[0.18em] text-cocoa-500/70 flex items-center gap-1.5">
              Secret key
              <LockKeyhole className="h-3.5 w-3.5" />
            </label>
            <input
              type="text"
              className="w-full rounded-2xl border border-cream-300 bg-cream-50/70 px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blush-200/80 focus:border-transparent transition-shadow tracking-wide"
              placeholder="soft-moon-1989"
              value={code}
              onChange={(e) => {
                setCode(e.target.value);
                setStatus("idle");
              }}
            />
          </div>

          <motion.button
            type="submit"
            whileHover={{
              y: -1,
              boxShadow: "0 16px 30px rgba(90, 70, 52, 0.28)",
            }}
            whileTap={{ y: 0 }}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-cocoa-600 text-cream-50 px-5 py-2.75 text-sm font-medium tracking-wide shadow-soft-card"
          >
            <KeyRound className="h-4 w-4" />
            <span>Unlock</span>
          </motion.button>
        </form>

        <p className="text-[11px] text-cocoa-500/80">
          For testing, you can use the sample key{" "}
          <code className="px-1.5 py-0.5 rounded-md bg-cream-100 border border-cream-300 text-[10px]">
            warm-tea-123
          </code>
          .
        </p>

        {!hydrated && (
          <p className="text-xs text-cocoa-500/75">Loading your vault…</p>
        )}

        {status === "not-found" && hydrated && (
          <motion.p
            className="text-xs text-blush-300/95 mt-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            No letter matched that key. Check for little dashes, spaces, or
            inside jokes you might have used.
          </motion.p>
        )}
      </motion.section>

      {letter && <LetterDisplay letter={letter} />}
    </div>
  );
}
