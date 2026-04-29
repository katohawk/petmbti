import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  buildFullReportText,
  getProfile,
  isPersonalityType,
  PERSONALITY_TYPES,
  QUESTIONS,
  scoreAnswers
} from "../src/lib/personality.ts";

describe("personality scoring", () => {
  it("contains 16 questions with four options each", () => {
    assert.equal(QUESTIONS.length, 16);
    assert.equal(QUESTIONS.every((question) => question.options.length === 4), true);
  });

  it("supports the 16 possible profile combinations", () => {
    assert.equal(PERSONALITY_TYPES.length, 16);
    assert.equal(new Set(PERSONALITY_TYPES).size, 16);
  });

  it("returns a valid four-letter type for complete answers", () => {
    const answers = Array.from({ length: QUESTIONS.length }, () => 0);
    const result = scoreAnswers(answers);

    assert.equal(isPersonalityType(result.type), true);
    assert.equal(result.breakdown.length, 4);
  });

  it("uses shared profile data for detailed reports", () => {
    const profile = getProfile("SAPB");
    const report = buildFullReportText({
      type: "SAPB",
      petName: "Momo",
      species: "Cat"
    });

    assert.match(profile.report.headline, /SAPB/);
    assert.match(report, /Momo/);
    assert.match(report, /Full Report/);
    assert.match(report, /Training Plan/);
  });
});
