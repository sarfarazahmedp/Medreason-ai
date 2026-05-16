"use client";

export default function TypingIndicator() {
  return (
    <div className="flex gap-3 items-end message-enter">
      <div className="w-8 h-8 rounded-xl teal-gradient flex items-center justify-center flex-shrink-0 shadow-sm">
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
      </div>
      <div className="bg-white border border-warm-100 rounded-2xl rounded-tl-sm shadow-sm px-4 py-3 flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-sage-400 dot-1 inline-block" />
        <span className="w-2 h-2 rounded-full bg-sage-400 dot-2 inline-block" />
        <span className="w-2 h-2 rounded-full bg-sage-400 dot-3 inline-block" />
      </div>
    </div>
  );
}
