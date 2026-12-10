import { Check, Copy } from 'lucide-react';
import React, { useState } from 'react';
import { parseMarkdownBlocks } from '../utils/markdown';

const KEYWORDS = new Set([
  'import', 'from', 'export', 'default', 'const', 'let', 'var', 'function', 'return',
  'interface', 'type', 'if', 'else', 'for', 'while', 'async', 'await', 'try', 'catch',
  'class', 'extends', 'new', 'def', 'public', 'private', 'void', 'SELECT', 'CREATE',
  'TABLE', 'INDEX', 'ON', 'PRIMARY', 'KEY', 'UNIQUE', 'NOT', 'NULL', 'DEFAULT',
  'VARCHAR', 'BOOLEAN', 'TRUE', 'FALSE', 'true', 'false', 'None',
]);

function highlightCodeLine(line: string): React.ReactNode[] {
  // Comment detection for #, //, --
  const commentMatch = /^(\s*)(#.*|\/\/.*|--.*)$/.exec(line);
  if (commentMatch) {
    return [
      <span key="ws">{commentMatch[1]}</span>,
      <span key="cmt" className="text-slate-500 italic">
        {commentMatch[2]}
      </span>,
    ];
  }

  const tokens = line.split(/(\s+|"[^"]*"|'[^']*'|`[^`]*`|[(){}[\].,:;=<>/+-])/g).filter(Boolean);
  return tokens.map((tok, idx) => {
    if (/^["'`].*["'`]$/.test(tok)) {
      return (
        <span key={idx} className="text-emerald-300">
          {tok}
        </span>
      );
    }
    if (KEYWORDS.has(tok)) {
      return (
        <span key={idx} className="text-sky-400 font-medium">
          {tok}
        </span>
      );
    }
    if (/^\d+$/.test(tok)) {
      return (
        <span key={idx} className="text-amber-300">
          {tok}
        </span>
      );
    }
    return <span key={idx}>{tok}</span>;
  });
}

function CodeBlock({ language, code }: { language: string; code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const lines = code.split('\n');

  return (
    <div className="my-6 rounded-xl border border-white/10 bg-[#0B0E16] overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.08] bg-[#0E131F]">
        <span className="font-mono text-xs text-slate-400">{language}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white transition-colors px-2 py-1 rounded hover:bg-white/5"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-[13px] leading-6 font-mono text-slate-200">
        <code>
          {lines.map((line, idx) => (
            <div key={idx} className="table-row">
              <span className="table-cell pr-4 select-none text-right text-slate-600 tabular-nums w-8">
                {idx + 1}
              </span>
              <span className="table-cell">{highlightCodeLine(line)}</span>
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}

function sanitizeHref(url: string): string | null {
  const trimmed = url.trim();
  if (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('#')
  ) {
    return trimmed;
  }
  return null;
}

function renderInlineText(text: string): React.ReactNode[] {
  const segments = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g);
  return segments.map((seg, idx) => {
    if (seg.startsWith('**') && seg.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-white">
          {seg.slice(2, -2)}
        </strong>
      );
    }
    if (seg.startsWith('`') && seg.endsWith('`')) {
      return (
        <code
          key={idx}
          className="font-mono text-[0.875em] px-1.5 py-0.5 rounded bg-white/[0.07] text-sky-300"
        >
          {seg.slice(1, -1)}
        </code>
      );
    }
    const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(seg);
    if (linkMatch) {
      const safeUrl = sanitizeHref(linkMatch[2]);
      if (safeUrl) {
        return (
          <a
            key={idx}
            href={safeUrl}
            target={safeUrl.startsWith('http') ? '_blank' : undefined}
            rel={safeUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
            className="text-[#60A5FA] hover:text-[#93C5FD] underline underline-offset-4"
          >
            {linkMatch[1]}
          </a>
        );
      }
      return <span key={idx}>{linkMatch[1]}</span>;
    }
    return <React.Fragment key={idx}>{seg}</React.Fragment>;
  });
}

export function MarkdownRenderer({ content }: { content: string }) {
  const blocks = parseMarkdownBlocks(content);

  return (
    <div className="space-y-5 text-[16px] leading-[1.75] text-slate-300">
      {blocks.map((block, index) => {
        if (block.type === 'heading') {
          if (block.level === 1) {
            return (
              <h2
                key={index}
                id={block.id}
                className="font-display text-2xl sm:text-3xl font-semibold text-white pt-4 scroll-mt-24"
              >
                {block.text}
              </h2>
            );
          }
          if (block.level === 2) {
            return (
              <h2
                key={index}
                id={block.id}
                className="font-display text-xl sm:text-2xl font-semibold text-white pt-5 scroll-mt-24"
              >
                {block.text}
              </h2>
            );
          }
          return (
            <h3
              key={index}
              id={block.id}
              className="font-display text-lg sm:text-xl font-semibold text-slate-100 pt-3 scroll-mt-24"
            >
              {block.text}
            </h3>
          );
        }

        if (block.type === 'code') {
          return <CodeBlock key={index} language={block.language} code={block.code} />;
        }

        if (block.type === 'blockquote') {
          return (
            <blockquote
              key={index}
              className="rounded-xl border border-white/10 bg-[#0E121B] px-5 py-4 text-slate-200 italic"
            >
              {renderInlineText(block.text)}
            </blockquote>
          );
        }

        if (block.type === 'list') {
          const Tag = block.ordered ? 'ol' : 'ul';
          return (
            <Tag
              key={index}
              className={`space-y-2 pl-6 ${
                block.ordered ? 'list-decimal' : 'list-disc'
              } marker:text-[#3B82F6]`}
            >
              {block.items.map((item, idx) => (
                <li key={idx} className="leading-relaxed">
                  {renderInlineText(item)}
                </li>
              ))}
            </Tag>
          );
        }

        return (
          <p key={index} className="leading-[1.75]">
            {renderInlineText(block.text)}
          </p>
        );
      })}
    </div>
  );
}
