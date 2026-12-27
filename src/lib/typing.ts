export type Word = { text: string; hold: number };
export type TypingState = { word: number; length: number; deleting: boolean };

/** The heading types each of these in turn. `hold` is how long it stays, in milliseconds. */
export const HEADING_WORDS: Word[] = [
  { text: "Welcome", hold: 1500 },
  { text: "My Portfolio", hold: 5000 },
];

export const TYPING_START: TypingState = { word: 0, length: 0, deleting: false };

/** Works out the next frame of the typing animation and how long to wait before showing it. */
export function nextTyping(state: TypingState, words: Word[]): { state: TypingState; delay: number } {
  const { text, hold } = words[state.word];
  if (state.deleting) {
    return state.length > 0
      ? { state: { ...state, length: state.length - 1 }, delay: 45 }
      : { state: { word: (state.word + 1) % words.length, length: 0, deleting: false }, delay: 300 };
  }
  if (state.length === text.length) return { state: { ...state, deleting: true }, delay: hold };
  return { state: { ...state, length: state.length + 1 }, delay: state.length ? 95 : 350 };
}
