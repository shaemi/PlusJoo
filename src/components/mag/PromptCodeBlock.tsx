"use client";

import { useState } from "react";

interface PromptCodeBlockProps {
  comment: string;
  content: string;
}

export function PromptCodeBlock({ comment, content }: PromptCodeBlockProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div
      dir="ltr"
      className="relative flex flex-col gap-2 rounded-[12px] border border-[#4f46e54d] bg-[#0b1120] p-[21px] text-left"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[12px] font-medium leading-[16px] text-[#eef2ff]">
          {comment}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="cursor-pointer rounded-[8px] border border-[#ffffff26] bg-[#ffffff14] px-2.5 py-1 font-sans text-[11px] font-medium text-[#eef2ff] transition-colors hover:bg-[#ffffff26]"
        >
          {copied ? "کپی شد ✓" : "کپی پرامپت"}
        </button>
      </div>
      <pre className="whitespace-pre-wrap break-words font-mono text-[14px] font-medium leading-[22px] text-white">
        {content}
      </pre>
    </div>
  );
}
