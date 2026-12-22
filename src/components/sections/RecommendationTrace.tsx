import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";

const evidence = [
  {
    id: "graph",
    label: "Graph traversal",
    source: "Team directory · West team",
    detail: "Jordan and Avery report to the same manager on the West team.",
    claim: "Ask Avery from the West team to join a peer coaching session.",
  },
  {
    id: "guidance",
    label: "Vector retrieval",
    source: "Coaching guide · Follow-up routines",
    detail: "Review overdue follow-ups and reserve two calendar blocks a week to clear them.",
    claim: "Set aside two weekly calendar blocks to clear overdue follow-ups.",
  },
  {
    id: "analytics",
    label: "Deterministic analytics",
    source: "Follow-up log · Last 30 days",
    detail: "Jordan completed 12 of 20 follow-ups on time. Avery completed 18 of 20.",
    claim: "Focus on on-time follow-ups. Jordan completed 60% on time and Avery completed 90%.",
  },
] as const;

type SourceId = (typeof evidence)[number]["id"];

const RecommendationTrace = () => {
  const [includedSources, setIncludedSources] = useState<ReadonlySet<SourceId>>(
    () => new Set(evidence.map(({ id }) => id)),
  );

  const toggleSource = (id: SourceId) => {
    setIncludedSources((previous) => {
      const next = new Set(previous);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  };

  return (
    <details className="trace">
      <summary className="trace__summary">
        <span>Trace the recommendation</span>
        <FiChevronDown aria-hidden="true" />
      </summary>
      <div className="trace__content">
        <p className="trace__intro">
          In this fictional example, a manager asks how to help Jordan improve follow-up. Turn
          evidence sources off to see which claims the recommendation can still support.
        </p>
        <fieldset className="trace__sources">
          <legend>Evidence used in the recommendation</legend>
          {evidence.map(({ id, label, detail, source }) => (
            <div key={id} className="trace__source">
              <label className="trace__option">
                <input
                  type="checkbox"
                  id={`trace-source-${id}`}
                  checked={includedSources.has(id)}
                  onChange={() => toggleSource(id)}
                  aria-describedby={`trace-detail-${id}`}
                />
                {label}
              </label>
              <p className="trace__detail" id={`trace-detail-${id}`}>
                <span className="mono trace__reference">{source}</span>
                {detail}
              </p>
            </div>
          ))}
        </fieldset>
        <div className="trace__result">
          <h3>Recommendation</h3>
          <div aria-live="polite" aria-atomic="true">
            {includedSources.size === 0 ? (
              <p>Recommendation withheld. Include at least one evidence source to continue.</p>
            ) : (
              <ul>
                {evidence
                  .filter(({ id }) => includedSources.has(id))
                  .map(({ id, claim, label }) => (
                    <li key={id}>
                      {claim}{" "}
                      <button
                        type="button"
                        onClick={() => document.getElementById(`trace-source-${id}`)?.focus()}
                        aria-label={`Inspect evidence from ${label}`}
                      >
                        {label}
                      </button>
                    </li>
                  ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </details>
  );
};

export default RecommendationTrace;
