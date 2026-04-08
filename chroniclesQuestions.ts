/**
 * ============================================================
 * OTAKU CHRONICLES — QUESTIONS CONFIG
 * ============================================================
 * Edit this file to update quiz questions at any time.
 * Each question has an id, the question text, and the correct answer.
 * Answers are case-insensitive when checked.
 * ============================================================
 */

export interface ChroniclesQuestion {
  id: number;
  question: string;
  correctAnswer: string; // case-insensitive match
}

const questions: ChroniclesQuestion[] = [
  {
    id: 1,
    question: "What blockchain is Otaku Genesis built on?",
    correctAnswer: "Ethereum",
  },
  {
    id: 2,
    question: "What does 'Genesis' represent in Otaku Genesis?",
    correctAnswer: "The beginning",
  },
  {
    id: 3,
    question: "What type of IP is Otaku Genesis building?",
    correctAnswer: "Anime",
  },
  {
    id: 4,
    question: "What is the Twitter handle of Otaku Genesis?",
    correctAnswer: "@otakugenesis_",
  },
  {
    id: 5,
    question: "What do early Otaku Genesis holders become?",
    correctAnswer: "Foundational characters",
  },
];

export default questions;
