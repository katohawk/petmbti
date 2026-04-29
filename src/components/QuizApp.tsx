"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { QUESTIONS, scoreAnswers } from "@/lib/personality";

type PetDetails = {
  petName: string;
  species: string;
};

export function QuizApp() {
  const router = useRouter();
  const [started, setStarted] = useState(false);
  const [petDetails, setPetDetails] = useState<PetDetails>({
    petName: "",
    species: "Cat"
  });
  const [answers, setAnswers] = useState<number[]>(() => Array(QUESTIONS.length).fill(-1));
  const [current, setCurrent] = useState(0);
  const [formError, setFormError] = useState("");

  const question = QUESTIONS[current];
  const selected = answers[current];
  const answeredCount = answers.filter((answer) => answer >= 0).length;
  const progress = Math.round((answeredCount / QUESTIONS.length) * 100);

  const canStart = useMemo(() => petDetails.petName.trim().length > 0, [petDetails.petName]);

  function startQuiz() {
    if (!canStart) {
      setFormError("Please enter your pet's name so the report can be personalized.");
      return;
    }

    setFormError("");
    setStarted(true);
  }

  function chooseAnswer(answerIndex: number) {
    setAnswers((currentAnswers) => {
      const next = [...currentAnswers];
      next[current] = answerIndex;
      return next;
    });
  }

  function goNext() {
    if (selected < 0) {
      setFormError("Please choose the option that fits best.");
      return;
    }

    setFormError("");

    if (current < QUESTIONS.length - 1) {
      setCurrent((value) => value + 1);
      return;
    }

    const result = scoreAnswers(answers);
    const payload = {
      ...petDetails,
      type: result.type,
      answers,
      scores: result.scores,
      breakdown: result.breakdown,
      completedAt: new Date().toISOString()
    };

    window.localStorage.setItem("petmbti:lastResult", JSON.stringify(payload));

    const query = new URLSearchParams({
      type: result.type,
      pet: petDetails.petName.trim(),
      species: petDetails.species.trim()
    });

    router.push(`/result?${query.toString()}`);
  }

  function goBack() {
    setFormError("");
    setCurrent((value) => Math.max(0, value - 1));
  }

  if (!started) {
    return (
      <main className="quiz-shell">
        <section className="quiz-intro">
          <div>
            <p className="eyebrow">Start Test</p>
            <h1>Tell us who they are</h1>
            <p>
              The test takes about three minutes. Choose the answer closest to everyday behavior; there are no perfect answers.
            </p>
          </div>

          <div className="intro-layout">
            <form className="pet-form" onSubmit={(event) => {
              event.preventDefault();
              startQuiz();
            }}>
              <label>
                Pet name
                <input
                  value={petDetails.petName}
                  onChange={(event) => setPetDetails((value) => ({
                    ...value,
                    petName: event.target.value
                  }))}
                  placeholder="Example: Momo"
                />
              </label>
              <label>
                Pet type
                <select
                  value={petDetails.species}
                  onChange={(event) => setPetDetails((value) => ({
                    ...value,
                    species: event.target.value
                  }))}
                >
                  <option>Cat</option>
                  <option>Dog</option>
                  <option>Rabbit</option>
                  <option>Bird</option>
                  <option>Other pet</option>
                </select>
              </label>
              {formError ? <p className="form-error">{formError}</p> : null}
              <button className="button primary" type="submit">Start Quiz</button>
            </form>
            <Image
              className="intro-image"
              src="/images/pet-09.svg"
              alt="Pet test placeholder illustration"
              width={520}
              height={520}
              priority
              unoptimized
            />
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="quiz-shell">
      <section className="quiz-card">
        <div className="quiz-topbar">
          <div>
            <p className="eyebrow">Question {current + 1} / {QUESTIONS.length}</p>
            <h1>{question.text}</h1>
          </div>
          <div className="progress-ring" aria-label={`Progress ${progress}%`}>
            {progress}%
          </div>
        </div>

        <div className="progress-track">
          <span style={{ width: `${progress}%` }} />
        </div>

        <div className="question-layout">
          <Image
            className="question-image"
            src={question.image}
            alt="Question placeholder illustration"
            width={420}
            height={420}
            unoptimized
          />
          <div className="answer-list" role="radiogroup" aria-label={question.text}>
            {question.options.map((option, index) => (
              <button
                className={selected === index ? "answer-option selected" : "answer-option"}
                key={option.text}
                onClick={() => chooseAnswer(index)}
                type="button"
                role="radio"
                aria-checked={selected === index}
              >
                <span className="answer-letter">{String.fromCharCode(65 + index)}</span>
                <span>
                  <strong>{option.text}</strong>
                  <small>{option.detail}</small>
                </span>
              </button>
            ))}
          </div>
        </div>

        {formError ? <p className="form-error">{formError}</p> : null}

        <div className="quiz-actions">
          <button className="button secondary" type="button" onClick={goBack} disabled={current === 0}>
            Previous
          </button>
          <button className="button primary" type="button" onClick={goNext}>
            {current === QUESTIONS.length - 1 ? "See Result" : "Next"}
          </button>
        </div>
      </section>
    </main>
  );
}
