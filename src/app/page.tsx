"use client";
// "use client" = this page runs in the browser, so it can use state (like variables
// that re-render the page when they change, similar to updating the DOM in plain JS).

import { useState } from "react";
import {
  questions,
  getVerdict,
  isConcern,
  type Answer,
  type Answers,
} from "@/lib/verdict";

type Stage = "start" | "questions" | "results";

const ANSWER_LABELS: Record<Answer, string> = { yes: "Yes", no: "No", unsure: "Not sure" };

export default function Home() {
  const [stage, setStage] = useState<Stage>("start");
  const [tool, setTool] = useState("");
  const [purpose, setPurpose] = useState("");
  const [index, setIndex] = useState(0); // which question we're on
  const [answers, setAnswers] = useState<Answers>({});
  const [showWhy, setShowWhy] = useState(false);

  // ---------- Start screen ----------
  if (stage === "start") {
    return (
      <main>
        <p className="eyebrow">EthiChat · AI tool review</p>
        <h1>Should we use this AI tool?</h1>
        <p>
          Answer {questions.length} questions as a review panel. They follow the five human values in our
          Ethical AI Policy, plus a governance check. Six are red lines: if any of these is not met,
          the tool can&apos;t be used yet.
        </p>
        <div className="card">
          <label htmlFor="tool">Tool name</label>
          <input id="tool" type="text" value={tool} onChange={(e) => setTool(e.target.value)} placeholder="e.g. a writing feedback tool" />
          <label htmlFor="purpose">What will it be used for?</label>
          <textarea id="purpose" rows={3} value={purpose} onChange={(e) => setPurpose(e.target.value)} placeholder="e.g. Year 7 English, feedback on drafts" />
          <p className="hint">Don&apos;t enter student names or personal data. EthiChat only records information about the tool.</p>
          <div className="nav">
            <span />
            <button className="primary" disabled={!tool.trim()} onClick={() => setStage("questions")}>
              Start review
            </button>
          </div>
        </div>
      </main>
    );
  }

  // ---------- Results screen ----------
  if (stage === "results") {
    const verdict = getVerdict(answers);
    return (
      <main>
        <p className="eyebrow">Review result</p>
        <h1>{tool}</h1>
        {purpose && <p>{purpose}</p>}

        <div className={`verdict ${verdict.level}`}>
          <h2>{verdict.label}</h2>
          <p style={{ margin: 0 }}>{verdict.explanation}</p>
        </div>

        {verdict.redLines.length > 0 && (
          <div className="banner">
            <h3>Red lines not met</h3>
            <ul>
              {verdict.redLines.map((q) => (
                <li key={q.id}>{q.question}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="card">
          <table>
            <thead>
              <tr><th>Question</th><th style={{ width: 110 }}>Answer</th></tr>
            </thead>
            <tbody>
              {questions.flatMap((q, i) => {
                const a = answers[q.id];
                const rows = [];
                // Start a new group row when the value changes from the previous question
                if (i === 0 || q.principle !== questions[i - 1].principle) {
                  rows.push(<tr key={`g${q.id}`} className="group-row"><td colSpan={2}>{q.principle}</td></tr>);
                }
                rows.push(
                  <tr key={q.id}>
                    <td>
                      {q.question}
                      {q.critical && <span className="redline-tag">Red line</span>}
                      {isConcern(q, a) && <div className="row-advice">{q.advice}</div>}
                    </td>
                    <td><span className={`pill ${a ?? "none"}`}>{a ? ANSWER_LABELS[a] : "Not answered"}</span></td>
                  </tr>
                );
                return rows;
              })}
            </tbody>
          </table>
        </div>

        <div className="nav no-print">
          <button className="ghost" onClick={() => { setStage("questions"); setShowWhy(false); }}>Change answers</button>
          <button className="primary" onClick={() => window.print()}>Print result</button>
        </div>
        <Footer />
      </main>
    );
  }

  // ---------- Questions screen ----------
  const q = questions[index];
  const answered = Object.values(answers).filter(Boolean).length;
  const isLast = index === questions.length - 1;

  function choose(a: Answer) {
    // Copy the old answers object and change one key (like {...obj, key: value} in JS)
    setAnswers({ ...answers, [q.id]: a });
    setShowWhy(a !== q.safe_answer); // show the advice straight away if it's a concern
  }

  function go(step: number) {
    setIndex(index + step);
    setShowWhy(false);
  }

  return (
    <main>
      <p className="eyebrow">Reviewing: {tool}</p>
      <p className="hint">Question {index + 1} of {questions.length} · {answered} answered</p>
      <div className="progress"><div style={{ width: `${(answered / questions.length) * 100}%` }} /></div>

      <div className="card">
        <span className="principle">{q.principle}</span>
        {q.critical && <span className="redline-tag">Red line</span>}
        <p className="question">{q.question}</p>

        <div className="answers">
          {(["yes", "no", "unsure"] as Answer[]).map((a) => (
            <button key={a} className={answers[q.id] === a ? `selected-${a}` : ""} onClick={() => choose(a)}>
              {ANSWER_LABELS[a]}
            </button>
          ))}
        </div>

        <p style={{ marginTop: 18 }}>
          <button className="link" onClick={() => setShowWhy(!showWhy)}>{showWhy ? "Hide advice" : "Why does this matter?"}</button>
        </p>
        {showWhy && <div className="advice">{q.advice}</div>}

        <div className="nav">
          <button className="ghost" disabled={index === 0} onClick={() => go(-1)}>Back</button>
          {isLast ? (
            <button className="primary" onClick={() => setStage("results")}>See result</button>
          ) : (
            <button className="primary" onClick={() => go(1)}>Next</button>
          )}
        </div>
      </div>
      <Footer />
    </main>
  );
}

function Footer() {
  return (
    <footer>
      Based on Molloy, L. (2026). <i>Ethical AI policy for K-12 schools</i> (Version 1). Built with the help of
      Claude (Anthropic, 2026) under the direction and oversight of Lauren Molloy.
    </footer>
  );
}
