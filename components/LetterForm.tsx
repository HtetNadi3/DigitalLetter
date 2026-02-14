"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PenSquare, KeyRound, Sparkles } from "lucide-react";
import type { LetterCategory } from "./types";

const categories: LetterCategory[] = [
  "Birthday",
  "Anniversary",
  "Love",
  "Family",
  "Custom",
];

export interface LetterFormValues {
  recipient: string;
  category: LetterCategory;
  customCategory?: string;
  topic: string;
  body: string;
  secretCode: string;
}

interface LetterFormProps {
  onSubmit: (values: LetterFormValues) => void;
}

export function LetterForm({ onSubmit }: LetterFormProps) {
  const [values, setValues] = useState<LetterFormValues>({
    recipient: "",
    category: "Love",
    customCategory: "",
    topic: "To read when you miss me",
    body: "",
    secretCode: "",
  });

  const handleChange = (field: keyof LetterFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!values.body.trim() || !values.secretCode.trim()) return;
    onSubmit(values);
    setValues((prev) => ({
      ...prev,
      body: "",
      secretCode: "",
    }));
  };

  const isCustom = values.category === "Custom";

  return (
    <motion.form
      layout
      onSubmit={handleSubmit}
      className="paper-surface max-w-3xl w-full mx-auto p-6 sm:p-8 space-y-6 bg-gradient-to-br from-cream-50 via-cream-100 to-blush-200/40"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="flex items-start gap-3">
        <div className="p-2.5 rounded-2xl bg-blush-200/60 text-cocoa-600 shadow-sm">
          <PenSquare className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif tracking-tight text-cocoa-600">
            Write a gentle letter
          </h1>
          <p className="text-sm text-cocoa-500/90 mt-1">
            Capture a moment, a memory, or a feeling to be opened when the time
            is just right.
          </p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-xs uppercase tracking-[0.16em] text-cocoa-500/70">
            Recipient
          </label>
          <input
            type="text"
            className="w-full rounded-2xl border border-cream-300 bg-cream-50/70 px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blush-200/80 focus:border-transparent transition-shadow"
            placeholder="For Mom, For Future Me, For You..."
            value={values.recipient}
            onChange={(e) => handleChange("recipient", e.target.value)}
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs uppercase tracking-[0.16em] text-cocoa-500/70">
            Category
          </label>
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleChange("category", cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                  values.category === cat
                    ? "bg-cocoa-600 text-cream-50 border-cocoa-600 shadow-sm shadow-cocoa-600/40 -translate-y-0.5"
                    : "bg-cream-50/60 text-cocoa-600 border-cream-300 hover:bg-cream-100/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {isCustom && (
        <div className="space-y-1.5">
          <label className="text-xs uppercase tracking-[0.16em] text-cocoa-500/70">
            Custom category
          </label>
          <input
            type="text"
            className="w-full rounded-2xl border border-cream-300 bg-cream-50/70 px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blush-200/80 focus:border-transparent transition-shadow"
            placeholder="Graduation, First Home, Quiet Sunday..."
            value={values.customCategory}
            onChange={(e) => handleChange("customCategory", e.target.value)}
          />
        </div>
      )}

      <div className="space-y-1.5">
        <label className="text-xs uppercase tracking-[0.16em] text-cocoa-500/70">
          Topic / prompt
        </label>
        <input
          type="text"
          className="w-full rounded-2xl border border-cream-300 bg-cream-50/70 px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blush-200/80 focus:border-transparent transition-shadow"
          placeholder="To read when you miss me"
          value={values.topic}
          onChange={(e) => handleChange("topic", e.target.value)}
        />
      </div>

      <div className="space-y-1.5">
        <label className="text-xs uppercase tracking-[0.16em] text-cocoa-500/70 flex items-center gap-1.5">
          Letter
          <Sparkles className="h-3.5 w-3.5 text-blush-300" />
        </label>
        <div className="paper-surface bg-cream-50/80 p-3 border-cream-200">
          <textarea
            className="letter-body w-full bg-transparent resize-none h-48 sm:h-56 soft-scroll outline-none"
            placeholder="Start with a memory, a promise, or a small detail you never want them to forget..."
            value={values.body}
            onChange={(e) => handleChange("body", e.target.value)}
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-[minmax(0,2fr),minmax(0,3fr)] gap-4 items-end">
        <div className="space-y-1.5">
          <label className="text-xs uppercase tracking-[0.16em] text-cocoa-500/70 flex items-center gap-1.5">
            Secret key for this letter
            <KeyRound className="h-3.5 w-3.5 text-cocoa-500/80" />
          </label>
          <input
            type="text"
            className="w-full rounded-2xl border border-cream-300 bg-cream-50/70 px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blush-200/80 focus:border-transparent transition-shadow tracking-wide"
            placeholder="soft-moon-1989"
            value={values.secretCode}
            onChange={(e) => handleChange("secretCode", e.target.value)}
          />
          <p className="text-[11px] text-cocoa-500/75">
            Use a phrase you&apos;ll both recognize – like an inside joke or a
            shared place.
          </p>
        </div>

        <div className="flex sm:justify-end">
          <motion.button
            whileHover={{
              y: -2,
              boxShadow: "0 18px 35px rgba(52, 34, 20, 0.32)",
            }}
            whileTap={{ y: 0 }}
            type="submit"
            className="inline-flex items-center gap-2 rounded-2xl bg-cocoa-600 text-cream-50 px-5 py-2.75 text-sm font-medium tracking-wide shadow-soft-card"
          >
            <span>Save to vault</span>
            <motion.span
              initial={{ x: 0 }}
              animate={{ x: [0, 4, 0] }}
              transition={{
                repeat: Infinity,
                duration: 1.8,
                ease: "easeInOut",
              }}
            >
              ✉️
            </motion.span>
          </motion.button>
        </div>
      </div>
    </motion.form>
  );
}
