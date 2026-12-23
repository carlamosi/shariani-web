'use client';

import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

/** Fallback for in-app browsers (Instagram, etc.) that block the Clipboard API. */
function legacyCopy(text: string): boolean {
  const el = document.createElement('textarea');
  el.value = text;
  el.readOnly = true;
  el.style.position = 'fixed';
  el.style.opacity = '0';
  document.body.appendChild(el);
  el.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    el.remove();
  }
}

interface CopyBizumButtonProps {
  code: string;
  labelCopy: string;
  labelCopied: string;
}

export function CopyBizumButton({
  code,
  labelCopy,
  labelCopied,
}: CopyBizumButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Never claim success if nothing was copied; the code stays visible next to the button.
      if (!legacyCopy(code)) return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 border cursor-pointer bg-white text-[var(--forest-dark)] hover:bg-[var(--paper)] border-[var(--border)] shadow-xs"
      aria-label={`${labelCopy} ${code}`}
    >
      {copied ? (
        <>
          <Check className="w-4 h-4 text-emerald-600" />
          <span className="text-emerald-700">{labelCopied}</span>
        </>
      ) : (
        <>
          <Copy className="w-4 h-4 text-[var(--forest)]" />
          <span>{labelCopy}</span>
        </>
      )}
    </button>
  );
}
