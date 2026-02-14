import { useEffect, useState } from "react";
import type { Letter } from "@/components/types";

const STORAGE_KEY = "digital-letter-vault";

const seedLetters: Letter[] = [
  {
    id: "seed-1",
    recipient: "Future You",
    category: "Love",
    topic: "To read when you miss me",
    body: "Hi love,\n\nIf you're reading this, it means we're apart for a little while. Close your eyes and remember the way we laugh together over the smallest, silliest things. Remember how safe it feels when we walk home side by side.\n\nI'm proud of you. I'm grateful for you. And no matter how far we are, a part of me is always sitting right next to you.\n\nWith all my warmth,\nMe",
    secretCode: "warm-tea-123",
    createdAt: new Date().toISOString(),
    // recipient already specified above
  } as Letter,
];

function loadLetters(): Letter[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seedLetters));
      return seedLetters;
    }
    const parsed = JSON.parse(raw) as Letter[];
    return parsed;
  } catch {
    return [];
  }
}

function saveLetters(letters: Letter[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(letters));
}

export function useLetters() {
  const [letters, setLetters] = useState<Letter[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const initial = loadLetters();
    setLetters(initial);
    setHydrated(true);
  }, []);

  const addLetter = (letter: Omit<Letter, "id" | "createdAt">) => {
    setLetters((prev) => {
      const next: Letter[] = [
        {
          ...letter,
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
        },
        ...prev,
      ];
      saveLetters(next);
      return next;
    });
  };

  const findBySecretCode = (code: string): Letter | undefined => {
    const normalized = code.trim().toLowerCase();
    return letters.find(
      (l) => l.secretCode.trim().toLowerCase() === normalized,
    );
  };

  return {
    letters,
    hydrated,
    addLetter,
    findBySecretCode,
  };
}
