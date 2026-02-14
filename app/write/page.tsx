"use client";

import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { useLetters } from '@/lib/useLetters';
import { LetterForm, LetterFormValues } from '@/components/LetterForm';

export default function WritePage() {
  const { addLetter } = useLetters();

  const handleSubmit = (values: LetterFormValues) => {
    addLetter(values);
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs text-cocoa-500/85 hover:text-cocoa-600"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          <span>Back to vault</span>
        </Link>
      </div>

      <LetterForm onSubmit={handleSubmit} />
    </div>
  );
}

