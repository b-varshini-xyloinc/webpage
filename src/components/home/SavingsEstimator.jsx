import { useRef, useState } from "react";

export default function SavingsEstimator({ name }) {
  const dialog = useRef(null);
  const [tasks, setTasks] = useState(100);
  const [minutes, setMinutes] = useState(6);
  const [percent, setPercent] = useState(50);
  const hours = tasks * minutes / 60;
  const saved = hours * percent / 100;

  return (
    <>
      <button className="estimate-trigger" type="button" onClick={() => dialog.current.showModal()}>
        Estimate time saved
      </button>
      <dialog className="estimator" ref={dialog} aria-label={`Time savings for ${name}`}>
        <form method="dialog"><button aria-label="Close" type="submit">×</button></form>
        <small>{name}</small>
        <h2>How much time could you save?</h2>
        {[
          ["Tasks per week", tasks, setTasks, 1, 1000],
          ["Minutes per task", minutes, setMinutes, 1, 60],
          ["Time automated (%)", percent, setPercent, 0, 100]
        ].map(([label, value, update, min, max]) => (
          <label key={label}>
            {label}<strong>{value}</strong>
            <input type="range" min={min} max={max} value={value}
              onChange={event => update(event.target.valueAsNumber)} />
          </label>
        ))}
        <output>{saved.toFixed(1)} hours saved per week</output>
        <div className="estimate-meter"><div style={{ width: percent + "%" }} /></div>
        <small>Estimated workload drops from {hours.toFixed(1)} to {(hours - saved).toFixed(1)} hours a week based on your inputs. Actual savings may vary.</small>
      </dialog>
    </>
  );
}
