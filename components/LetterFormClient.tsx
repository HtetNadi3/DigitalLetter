"use client";
import { LetterForm, LetterFormValues } from "./LetterForm";

export default function LetterFormClient() {
  const handleSubmit = (values: LetterFormValues) => {
    try {
      const existing = JSON.parse(localStorage.getItem("letters") || "[]");
      existing.push(values);
      localStorage.setItem("letters", JSON.stringify(existing));
      console.log("Saved letter:", values);
      // optional simple feedback
      // alert("Letter saved locally");
    } catch (e) {
      console.error("Failed to save letter", e);
    }
  };

  return <LetterForm onSubmit={handleSubmit} />;
}
