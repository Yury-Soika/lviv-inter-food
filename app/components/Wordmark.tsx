import { BUSINESS } from "../lib/business";

type Props = {
  /** `dark` inverts the lockup for use on blue panels. */
  tone?: "light" | "dark";
};

/** Monogram tile + two-line wordmark, used in the header and footer. */
export const Wordmark = ({ tone = "light" }: Props) => {
  const primary = tone === "dark" ? "text-white" : "text-ink";
  const secondary = tone === "dark" ? "text-white/60" : "text-ink-faint";

  return (
    <span className="flex items-center gap-2.5">
      <span
        aria-hidden
        className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-blue text-[13px] font-black tracking-tight text-yellow md:h-10 md:w-10 md:text-sm"
      >
        {BUSINESS.shortName}
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`text-[13px] font-extrabold leading-[1.15] tracking-tight sm:text-[15px] md:text-[17px] ${primary}`}
        >
          Lviv International
        </span>
        {/* The city line is dropped on the narrowest screens so the lockup
            stays a compact two lines next to the action buttons. */}
        <span
          className={`mt-1 hidden text-[10px] font-semibold uppercase tracking-[0.16em] sm:block md:text-[11px] ${secondary}`}
        >
          Food Store
        </span>
      </span>
    </span>
  );
};
