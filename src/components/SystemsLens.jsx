import { useState } from 'react';

const systems = [
  {
    id: 'downtime',
    label: 'Downtime',
    question: 'Would a faster changeover cut Friday’s overtime bill?',
    outcome: 'The same orders ship on time with fewer paid hours.',
    levers: ['changeover time', 'production schedule'],
    context: ['crew size', 'overtime rate', 'remaining orders'],
    constraints: ['shift end', 'shipping deadline'],
    engine: 'Move the finish time 15 minutes earlier. How many of those minutes were paid at overtime rates?',
    decision: 'In the example, cutting 15 minutes saves $63 on Friday and $0 on Monday.',
  },
  {
    id: 'science',
    label: 'Protein research',
    question: 'Which experiment could change our understanding of a protein?',
    outcome: 'A measurement that helps narrow the search.',
    levers: ['choice of experiment', 'size of the study'],
    context: ['previous measurements', 'model uncertainty'],
    constraints: ['lab time', 'cost per measurement'],
    engine: 'Consider both the predicted result and how much a new measurement could change the model.',
    decision: 'Compare the most promising prediction with a more uncertain one that could reveal a blind spot.',
  },
  {
    id: 'intelligence',
    label: 'AI evaluation',
    question: 'Can I reproduce the number in an AI-generated report?',
    outcome: 'Another analyst can get the same answer from the same records.',
    levers: ['metric definition', 'comparison period'],
    context: ['source records', 'data version'],
    constraints: ['access permissions', 'available history'],
    engine: 'Run the calculation against a known example and check the definition and filters the assistant used.',
    decision: 'Show the calculation with its sources. If the necessary records are missing, explain the gap.',
  },
];

function VariableGroup({ label, values, kind }) {
  return (
    <div className={`lens-variable-group lens-variable-group--${kind}`}>
      <span>{label}</span>
      <div>
        {values.map((value) => <span className="lens-chip" key={value}>{value}</span>)}
      </div>
    </div>
  );
}

export default function SystemsLens() {
  const [selected, setSelected] = useState(systems[0].id);
  const system = systems.find((item) => item.id === selected) ?? systems[0];

  return (
    <div className="systems-lens">
      <div className="lens-toolbar">
        <div>
          <span className="meta-label">Compare examples</span>
          <p>Choose a question to see which assumptions matter.</p>
        </div>
        <div className="lens-switcher" aria-label="Choose an area to examine">
          {systems.map((item) => (
            <button
              type="button"
              key={item.id}
              aria-pressed={item.id === selected}
              onClick={() => setSelected(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="lens-panel" key={system.id}>
        <div className="lens-question">
          <span className="meta-label">Question</span>
          <strong>{system.question}</strong>
        </div>

        <div className="lens-map">
          <article className="lens-outcome">
            <span className="meta-label">What success looks like</span>
            <strong>{system.outcome}</strong>
          </article>

          <div className="lens-variables">
            <VariableGroup label="What you can change" values={system.levers} kind="lever" />
            <VariableGroup label="What you need to account for" values={system.context} kind="context" />
            <VariableGroup label="What limits the choice" values={system.constraints} kind="constraint" />
          </div>

          <article className="lens-engine">
            <span className="meta-label">How options are evaluated</span>
            <strong>{system.engine}</strong>
          </article>

          <article className="lens-decision">
            <span className="meta-label">What follows</span>
            <strong>{system.decision}</strong>
          </article>
        </div>
      </div>
    </div>
  );
}
