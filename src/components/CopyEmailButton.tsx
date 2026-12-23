"use client";

import { useState } from "react";

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#183b4e] transition-colors hover:bg-[#e7eff3] cursor-pointer"
    >
      {copied ? "Copied" : "Copy email"}
    </button>
  );
}
