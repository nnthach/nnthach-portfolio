'use client';

import type { ReactNode } from 'react';
import { Copy } from 'lucide-react';
import { useToast } from './Toast';

type Props = { text: string; label: string; labelCopied: string; labelFailed: string; className?: string; children?: ReactNode };

export function CopyButton({ text, label, labelCopied, labelFailed, className, children }: Props) {
  const { show } = useToast();
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      show(labelCopied);
    } catch {
      show(`${labelFailed} ${text}`, 'error');
    }
  }
  // with children the text itself is the button (e.g. the sidebar email); otherwise an icon button
  if (children) {
    return (
      <button type="button" onClick={copy} aria-label={label} title={label}
        className={`cursor-copy text-left transition-colors duration-200 hover:text-accent ${className ?? ''}`}>
        {children}
      </button>
    );
  }
  return (
    <button type="button" onClick={copy} aria-label={label} title={label}
      className={`grid size-8 shrink-0 place-items-center rounded-lg bg-card-2 text-muted transition-colors hover:text-accent ${className ?? ''}`}>
      <Copy size={14} aria-hidden />
    </button>
  );
}
