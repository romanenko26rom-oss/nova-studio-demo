"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const panelId = useId();
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="faq-item">
      <h3 className="faq-question">
        <button
          type="button"
          className="faq-trigger"
          aria-controls={panelId}
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          <span>{question}</span>
          <Plus aria-hidden="true" size={20} />
        </button>
      </h3>
      <div
        id={panelId}
        className="faq-panel"
        data-open={expanded}
        inert={!expanded}
      >
        <div className="faq-panel-inner">
          <p>{answer}</p>
        </div>
      </div>
    </div>
  );
}

export function FaqAccordion({ items }: { items: string[][] }) {
  return (
    <div className="faq">
      {items.map(([question, answer]) => (
        <FaqItem key={question} question={question} answer={answer} />
      ))}
    </div>
  );
}
