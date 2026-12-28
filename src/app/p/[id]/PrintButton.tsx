"use client";

export function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="no-print rounded-full border border-[#1c1a17]/30 px-7 py-4 font-semibold transition-colors hover:border-[#1c1a17] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c1a17]"
    >
      Download PDF
    </button>
  );
}
