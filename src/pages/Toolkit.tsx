import { useSearchParams } from "react-router-dom";
import { GradeLab } from "../components/GradeLab";
import { WeeklyLoop } from "../components/WeeklyLoop";
import { Icon } from "../components/Icon";

export function Toolkit() {
  const [params, setParams] = useSearchParams();
  const tab = params.get("tab") === "loop" ? "loop" : "grades";
  const moduleParam = params.get("module");

  function switchTab(next: "grades" | "loop") {
    const nextParams: Record<string, string> = { tab: next };
    if (next === "loop" && moduleParam) nextParams.module = moduleParam;
    setParams(nextParams);
  }

  return (
    <main className="toolkit-page">
      <header className="page-head">
        <span className="eyebrow">THE TOOLKIT // PLAY SMART</span>
        <h1>Two tools. Every week.</h1>
        <p>
          One shows where the points are. The other turns the weekly workflow into five checkboxes. Use them before the
          deadline, not after.
        </p>
        <div className="tool-tabs" role="tablist" aria-label="Toolkit tabs">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "grades"}
            className={tab === "grades" ? "is-active" : ""}
            onClick={() => switchTab("grades")}
          >
            <Icon name="calculator" size={16} /> GRADE LAB
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "loop"}
            className={tab === "loop" ? "is-active" : ""}
            onClick={() => switchTab("loop")}
          >
            <Icon name="loop" size={16} /> WEEKLY LOOP
          </button>
        </div>
      </header>

      {tab === "grades" ? <GradeLab /> : <WeeklyLoop />}

      <div className="toolkit-note">
        <Icon name="shield" size={16} />
        <p>
          Both tools save to this browser only. They are study aids, not the official gradebook or LMS. Always verify
          submissions and scores in the course.
        </p>
      </div>
    </main>
  );
}
