"use client";

import { useEffect, useState } from "react";
import { SquareTerminal } from "lucide-react";

/*
  The Home hero's terminal window (taken from the Cascadia site's theme).
  It plays one sample search, once: the command types itself, then search, rank, screen and shortlist appear in turn.
  The first two steps are the AI, the third is Punit ("AI-powered sourcing. Human expertise.").
  It's an example, so the title bar always says so. Keep it that way: no real names, companies or result numbers.
  Keep every line under 47 characters (prompt included) so it fits on small phones.
  It shows the Mac look first (also on phones),
  then matches Windows or Linux visitors once the page loads. Preview a look with ?os=windows, linux or mac.
  Styles: "Hero terminal" in globals.css. People who turn off motion see it all at once.
*/

type Platform = "mac" | "windows" | "linux";

const command = "scalewrk hire ai-engineer"; // 25 characters: update .typing in globals.css if this changes

const stages: [string, string][] = [
  ["search", "AI searches LinkedIn"],
  ["rank", "AI puts the best matches first"],
  ["screen", "Punit screens every candidate"],
  ["shortlist", "a few strong people"],
];

// Made-up types of people, not real candidates
const shortlist = ["ML engineer, Seattle", "Backend engineer, builds with LLMs, Toronto", "AI engineer, open to moving, Vancouver"];

/** Delay (in seconds) before a line appears. */
const at = (seconds: number) => ({ "--t": `${seconds}s` }) as React.CSSProperties;

const cx = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(" ");

/** Guess the visitor's desktop OS. Phones and anything unknown get the Mac look. */
function detectPlatform(): Platform {
  const forced = new URLSearchParams(window.location.search).get("os");
  if (forced === "windows" || forced === "linux" || forced === "mac") return forced;
  const nav = navigator as Navigator & { userAgentData?: { platform?: string; mobile?: boolean } };
  const hint = (nav.userAgentData?.platform ?? "").toLowerCase();
  const ua = navigator.userAgent.toLowerCase();
  if (nav.userAgentData?.mobile || /android|iphone|ipad|ipod/.test(ua)) return "mac";
  if (hint.includes("windows") || ua.includes("windows")) return "windows";
  if (hint.includes("linux") || hint.includes("chrome os") || ua.includes("linux") || ua.includes("cros")) return "linux";
  return "mac";
}

/** The prompt that starts each line, styled like that OS's default shell. */
function Prompt({ platform }: { platform: Platform }) {
  if (platform === "windows") {
    return (
      <span aria-hidden="true" className="text-[#cccccc]">
        PS C:\Users\visitor&gt;{" "}
      </span>
    );
  }
  if (platform === "linux") {
    return (
      <span aria-hidden="true">
        <span className="font-bold text-[#8ae234]">visitor@scalewrk</span>
        <span className="text-[#eeeeec]">:</span>
        <span className="font-bold text-[#729fcf]">~</span>
        <span className="text-[#eeeeec]">$</span>{" "}
      </span>
    );
  }
  return (
    <span aria-hidden="true">
      <span className="text-[#00a693]">visitor@scalewrk</span> <span className="text-[#00a693]">~</span>{" "}
      <span className="text-muted">%</span>{" "}
    </span>
  );
}

function TitleBar({ platform }: { platform: Platform }) {
  if (platform === "windows") {
    return (
      <div className="flex h-8 items-center bg-[#1f1f1f] pl-3 sm:h-9">
        <SquareTerminal aria-hidden="true" className="mr-2 size-3.5 shrink-0 text-[#cccccc]" />
        <span className="truncate text-[11px] text-[#cccccc] sm:text-xs">Example search</span>
        <span aria-hidden="true" className="ml-auto flex h-full gap-px">
          {["min", "max", "close"].map((name) => (
            <span key={name} className={cx("h-full w-10 sm:w-11", name === "close" ? "bg-[#c42b1c]" : "bg-white/[0.08]")} />
          ))}
        </span>
      </div>
    );
  }
  if (platform === "linux") {
    return (
      <div className="relative flex items-center bg-[#303030] px-3 py-1.5 sm:py-2">
        <span className="pointer-events-none absolute inset-x-0 text-center text-[11px] font-semibold text-[#eeeeec] sm:text-xs">
          example search
        </span>
        <span aria-hidden="true" className="ml-auto flex gap-2.5">
          {["min", "max", "close"].map((name) => (
            <span key={name} className="size-5 rounded-full bg-white/[0.12] sm:size-6" />
          ))}
        </span>
      </div>
    );
  }
  return (
    <div className="relative flex items-center gap-1.5 border-b border-white/[0.06] bg-white/[0.04] px-4 py-2 sm:py-2.5">
      {["bg-[#ff5f57]", "bg-[#febc2e]", "bg-[#28c840]"].map((colour) => (
        <span key={colour} aria-hidden="true" className={`size-3 rounded-full ${colour}`} />
      ))}
      <span className="pointer-events-none absolute inset-x-0 text-center font-mono text-[11px] text-body sm:text-xs">
        example search
      </span>
    </div>
  );
}

export function HeroTerminal({ className = "" }: { className?: string }) {
  const [platform, setPlatform] = useState<Platform>("mac");

  useEffect(() => {
    // Read the browser once after mount; the server has no navigator.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPlatform(detectPlatform());
  }, []);

  return (
    <div
      className={cx(
        "terminal-box min-w-0 overflow-hidden border text-left shadow-[0_0_90px_-24px_rgb(0_166_147/0.3)]",
        platform === "windows" && "rounded-lg border-white/10 bg-[#0c0c0c] text-[#cccccc]",
        platform === "linux" && "rounded-xl border-white/10 bg-[#1e1e1e] text-[#eeeeec]",
        platform === "mac" && "rounded-xl border-brand/20 bg-[#0b0c0e] text-ink",
        className,
      )}
      data-platform={platform}
    >
      <TitleBar platform={platform} />
      <div className="terminal-text px-4 py-3 font-mono sm:p-5">
        <p className="whitespace-nowrap">
          <Prompt platform={platform} />
          <span className="typing">{command}</span>
        </p>
        {/* One line at a time: --t is when each line appears */}
        <dl className="mt-[0.4em]">
          {stages.map(([key, value], index) => (
            <div key={key} style={at(2.3 + index * 0.75)} className="terminal-output flex gap-[1ch] whitespace-nowrap">
              <dt
                className={cx(
                  "w-[10ch] shrink-0",
                  platform === "windows" ? "text-[#3b78ff]" : platform === "linux" ? "text-[#729fcf]" : "text-[#7aa2f7]",
                )}
              >
                {key}:
              </dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        {/* Phones skip the list, so the two hero buttons stay on the first screen */}
        <ol className="mt-[0.4em] hidden sm:block">
          {shortlist.map((person, index) => (
            <li key={person} style={at(4.9 + index * 0.2)} className="terminal-output whitespace-nowrap">
              <span className="text-muted">{"\u00a0\u00a0"}{index + 1}.</span> {person}
            </li>
          ))}
        </ol>
        <p aria-hidden="true" style={at(5.7)} className="terminal-output mt-[0.4em] whitespace-nowrap">
          <Prompt platform={platform} />
          <span
            className={cx(
              "cursor inline-block translate-y-[0.2em] bg-current opacity-80",
              platform === "windows" ? "h-[0.15em] w-[0.6em]" : "h-[1.15em] w-[0.6em]",
            )}
          />
        </p>
      </div>
    </div>
  );
}
