import { describe, expect, it } from "vitest";
import { TYPING_START, nextTyping } from "@/lib/typing";

const words = [
  { text: "Hi", hold: 1000 },
  { text: "Yo", hold: 2000 },
];

const play = (steps: number) => {
  let state = TYPING_START;
  const frames = [];
  for (let i = 0; i < steps; i++) {
    const next = nextTyping(state, words);
    state = next.state;
    frames.push({ text: words[state.word].text.slice(0, state.length), delay: next.delay });
  }
  return frames;
};

describe("nextTyping", () => {
  it("types a word, holds it, deletes it, then types the next one", () => {
    expect(play(9).map((frame) => frame.text)).toEqual(["H", "Hi", "Hi", "H", "", "", "Y", "Yo", "Yo"]);
  });

  it("holds each finished word for its own time", () => {
    const frames = play(9);
    expect(frames[2].delay).toBe(1000);
    expect(frames[8].delay).toBe(2000);
  });

  it("goes back to the first word after the last one", () => {
    expect(nextTyping({ word: 1, length: 0, deleting: true }, words).state).toEqual(TYPING_START);
  });
});
