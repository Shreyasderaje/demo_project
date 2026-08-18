import { useCallback, useState } from "react";
import { TIMER_HTML } from "./timerDocument";

const FILE_NAME = "neon-synthwave-pomodoro.html";

export default function App() {
  const [toast, setToast] = useState(false);

  const download = useCallback(() => {
    const blob = new Blob([TIMER_HTML], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = FILE_NAME;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 2000);
    setToast(true);
    window.setTimeout(() => setToast(false), 2800);
  }, []);

  return (
    <div className="fixed inset-0 bg-[#07000f]">
      <iframe
        title="Neon Synthwave Pomodoro Timer"
        srcDoc={TIMER_HTML}
        className="block h-full w-full border-0"
      />

      {/* Save-the-file chip */}
      <button
        type="button"
        onClick={download}
        className={[
          "group fixed bottom-4 right-4 z-30 flex items-center gap-2.5",
          "border border-[#ff2d95]/60 bg-[#12002b]/90 px-4 py-2.5",
          "font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#ff9ac6]",
          "[clip-path:polygon(9px_0,100%_0,100%_calc(100%-9px),calc(100%-9px)_100%,0_100%,0_9px)]",
          "transition-all duration-200 hover:-translate-y-0.5 hover:text-white",
          "hover:border-[#ff2d95] hover:[box-shadow:0_0_22px_rgba(255,45,149,0.55)]",
          "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00f0ff]",
        ].join(" ")}
        aria-label="Download the single-file HTML version"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="square"
          className="transition-transform duration-200 group-hover:translate-y-0.5"
          aria-hidden="true"
        >
          <path d="M12 3v11" />
          <path d="M7 10l5 5 5-5" />
          <path d="M4 20h16" />
        </svg>
        <span>
          Save .html <span className="text-[#00f0ff]/80">· single file</span>
        </span>
      </button>

      {/* Confirmation toast */}
      <div
        aria-live="polite"
        className={[
          "pointer-events-none fixed bottom-16 right-4 z-30 transition-all duration-300",
          toast ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
        ].join(" ")}
      >
        <div className="border border-[#00f0ff]/60 bg-[#001a20]/95 px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#8df6ff] [box-shadow:0_0_18px_rgba(0,240,255,0.35)] [clip-path:polygon(7px_0,100%_0,100%_calc(100%-7px),calc(100%-7px)_100%,0_100%,0_7px)]">
          Saved — open it in any browser
        </div>
      </div>
    </div>
  );
}
