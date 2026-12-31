"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Crosshair, Search } from "lucide-react";

const SimpleSubHeaderSearchBarEngine = dynamic(
  () => import("./SimpleSubHeaderSearchBarEngine"),
  { ssr: false }
);

/**
 * Lightweight SSR-safe shell for the homepage sub-header search console.
 * Keeps all location/service/doctor/condition/product data strictly out of the
 * initial homepage client bundle until the user focuses, types, presses Cmd/Ctrl+K,
 * or taps "Use GPS".
 */
export default function SimpleSubHeaderSearchBar() {
  const [engineActive, setEngineActive] = useState(false);
  const [initialState, setInitialState] = useState<{
    initialOpen: boolean;
    initialQuery: string;
    initialTriggerGps: boolean;
  }>({
    initialOpen: false,
    initialQuery: "",
    initialTriggerGps: false,
  });

  useEffect(() => {
    if (engineActive) return;
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setInitialState({ initialOpen: true, initialQuery: "", initialTriggerGps: false });
        setEngineActive(true);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [engineActive]);

  if (engineActive) {
    return (
      <SimpleSubHeaderSearchBarEngine
        initialOpen={initialState.initialOpen}
        initialQuery={initialState.initialQuery}
        initialTriggerGps={initialState.initialTriggerGps}
      />
    );
  }

  return (
    <div
      role="search"
      aria-label="Diagnostic search console"
      className="w-full relative z-40 px-3 sm:px-6 md:px-8 pt-5 sm:pt-7 pb-2 sm:pb-3"
    >
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 max-w-4xl h-14 bg-gradient-to-r from-pink-500/15 via-purple-500/15 to-blue-500/15 blur-2xl rounded-full pointer-events-none -z-10"
      />

      <div className="max-w-5xl mx-auto">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setInitialState({ initialOpen: true, initialQuery: "", initialTriggerGps: false });
            setEngineActive(true);
          }}
          suppressHydrationWarning
          className={`
            relative flex flex-row items-center w-full
            px-3 sm:px-4 py-2 sm:py-2.5
            rounded-2xl sm:rounded-3xl
            bg-white/95 backdrop-blur-2xl
            border border-slate-200/90
            transition-all duration-300 ease-out
            shadow-[0_16px_36px_-6px_rgba(20,15,45,0.14),0_6px_16px_-4px_rgba(20,15,45,0.08),inset_0_1.5px_0_rgba(255,255,255,1),inset_0_-1.5px_2px_rgba(0,0,0,0.02)]
            hover:shadow-[0_22px_45px_-8px_rgba(20,15,45,0.18),0_8px_20px_-4px_rgba(20,15,45,0.10),inset_0_1.5px_0_rgba(255,255,255,1)]
            hover:-translate-y-0.5
            focus-within:border-blue-400/80
            focus-within:shadow-[0_24px_50px_-8px_rgba(69,104,220,0.22),0_10px_20px_-4px_rgba(176,106,179,0.15),inset_0_2px_0_rgba(255,255,255,1)]
            focus-within:ring-2 focus-within:ring-[#4568dc]/25
          `}
        >
          <div className="relative shrink-0">
            <button
              type="button"
              suppressHydrationWarning
              onClick={() => {
                setInitialState({ initialOpen: false, initialQuery: "", initialTriggerGps: true });
                setEngineActive(true);
              }}
              className={`
                flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 text-left
                rounded-xl transition-all duration-200 cursor-pointer group
                bg-blue-50/70 hover:bg-blue-100/90 active:scale-95 select-none
                border border-blue-200/60
              `}
              title="Click to detect nearest diagnostic center via GPS"
            >
              <Crosshair
                size={16}
                className="text-blue-600 shrink-0 transition-transform duration-300 group-hover:rotate-45"
              />
              <span className="text-xs sm:text-sm font-bold text-blue-950 whitespace-nowrap leading-none">
                Use GPS
              </span>
            </button>
          </div>

          <div
            aria-hidden="true"
            className="w-[1px] h-6 sm:h-7 bg-slate-200/90 mx-2 sm:mx-3 shrink-0 self-center"
          />

          <div className="relative flex-grow flex items-center min-w-0">
            <Search
              size={18}
              className="text-slate-400 shrink-0 mr-2 sm:mr-3 pointer-events-none"
            />
            <input
              type="text"
              aria-label="Search MRI, CT Scan, blood test, doctors, locations"
              placeholder="Search MRI, CT Scan, blood test, doctors, locations..."
              defaultValue=""
              onFocus={(e) => {
                setInitialState({
                  initialOpen: true,
                  initialQuery: e.target.value,
                  initialTriggerGps: false,
                });
                setEngineActive(true);
              }}
              onChange={(e) => {
                setInitialState({
                  initialOpen: true,
                  initialQuery: e.target.value,
                  initialTriggerGps: false,
                });
                setEngineActive(true);
              }}
              suppressHydrationWarning
              className="w-full text-slate-800 placeholder-slate-400 text-xs sm:text-sm md:text-base font-semibold outline-none bg-transparent truncate"
            />
            <span className="hidden md:inline-flex items-center gap-0.5 text-[10px] font-mono font-bold text-slate-600 bg-slate-100/90 border border-slate-200/70 px-1.5 py-0.5 rounded-md shrink-0 shadow-xs mr-1 select-none">
              ⌘K
            </span>
          </div>
        </form>
      </div>
    </div>
  );
}
