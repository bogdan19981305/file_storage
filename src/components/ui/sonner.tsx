"use client";

import { Toaster as Sonner } from "sonner";

export function Toaster() {
  return (
    <Sonner
      position="top-center"
      expand={false}
      richColors
      closeButton
      toastOptions={{
        classNames: {
          toast:
            "font-sans border border-slate-200/90 bg-white text-slate-900 shadow-lg shadow-slate-200/50",
          title: "font-semibold text-slate-900",
          description: "text-slate-600",
          success: "border-emerald-200/80",
          error: "border-red-200/80",
        },
      }}
    />
  );
}
