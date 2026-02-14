"use client";

import { motion } from 'framer-motion';
import { Letter } from './types';
import { CalendarDays, HeartHandshake } from 'lucide-react';

interface LetterDisplayProps {
  letter: Letter;
}

export function LetterDisplay({ letter }: LetterDisplayProps) {
  const categoryLabel =
    letter.category === 'Custom' && letter.customCategory
      ? letter.customCategory
      : letter.category;

  return (
    <motion.div
      className="paper-surface max-w-3xl w-full mx-auto p-6 sm:p-8 bg-gradient-to-br from-cream-50 via-cream-100 to-cream-200/60"
      initial={{ scale: 0.96, opacity: 0, y: 24 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.18, 0.89, 0.32, 1.28] }}
    >
      <motion.div
        className="overflow-hidden rounded-2xl border border-cream-200 bg-cream-50"
        initial={{ maxHeight: 0, opacity: 0 }}
        animate={{ maxHeight: 900, opacity: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <div className="px-5 sm:px-7 pt-5 pb-3 border-b border-cream-200 bg-gradient-to-r from-cream-50 to-blush-200/30 flex flex-wrap items-center gap-3 justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-cocoa-500/70">
              For {letter.recipient || 'someone special'}
            </p>
            <h2 className="font-serif text-xl sm:text-2xl mt-1 text-cocoa-600">
              {letter.topic}
            </h2>
          </div>
          <div className="flex flex-col items-end gap-1 text-xs text-cocoa-500/80">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cream-100 border border-cream-300">
              <HeartHandshake className="h-3.5 w-3.5 text-blush-300" />
              <span>{categoryLabel}</span>
            </div>
            <div className="inline-flex items-center gap-1.5 text-[11px]">
              <CalendarDays className="h-3.5 w-3.5" />
              <span>
                {new Date(letter.createdAt).toLocaleDateString(undefined, {
                  year: 'numeric',
                  month: 'short',
                  day: '2-digit'
                })}
              </span>
            </div>
          </div>
        </div>

        <div className="px-5 sm:px-7 py-6 bg-cream-50/90">
          <div className="letter-body whitespace-pre-wrap soft-scroll max-h-[420px] pr-1.5">
            {letter.body}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

