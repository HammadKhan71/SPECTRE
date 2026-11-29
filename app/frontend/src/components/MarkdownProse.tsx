import React from 'react';

interface Props {
  text: string;
  selectedFactId?: string | null;
  onCitationClick?: (factId: string) => void;
}

/**
 * Zero-dependency offline editorial Markdown renderer tailored for SPECTRE.
 * Renders markdown tables, bullet lists, headings, bold/italic, inline code,
 * and converts [F#] / [ F# ] / 【F#】 references into interactive citation chips.
 */
export const MarkdownProse: React.FC<Props> = ({ text, selectedFactId, onCitationClick }) => {
  const renderInline = (line: string, keyPrefix: string): React.ReactNode[] => {
    // Tokenize citations, bold, italic, and inline code
    const tokenRegex = /([\[\u3010]\s*F\d+\s*[\]\u3011]|\*\*[^*]+\*\*|`[^`]+`|\*[^*\n]+\*)/g;
    const parts = line.split(tokenRegex);
    return parts.map((part, idx) => {
      if (!part) return null;
      const cite = part.match(/^[\[\u3010]\s*(F\d+)\s*[\]\u3011]$/);
      if (cite) {
        const fid = cite[1];
        return (
          <button
            key={`${keyPrefix}-c-${idx}`}
            type="button"
            className={`citation-chip ${selectedFactId === fid ? 'active' : ''}`}
            onClick={() => onCitationClick?.(fid)}
            title={`Inspect evidence slip ${fid} and focus graph`}
          >
            [{fid}]
          </button>
        );
      }
      if (part.startsWith('**') && part.endsWith('**')) {
        const inner = part.slice(2, -2);
        return (
          <strong key={`${keyPrefix}-b-${idx}`} style={{ fontStyle: 'normal', fontWeight: 700 }}>
            {renderInline(inner, `${keyPrefix}-bi-${idx}`)}
          </strong>
        );
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return (
          <code key={`${keyPrefix}-code-${idx}`} className="inline-mono-code">
            {part.slice(1, -1)}
          </code>
        );
      }
      if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
        return <em key={`${keyPrefix}-i-${idx}`}>{part.slice(1, -1)}</em>;
      }
      return <React.Fragment key={`${keyPrefix}-t-${idx}`}>{part}</React.Fragment>;
    });
  };

  const lines = (text || '').replace(/\r\n/g, '\n').split('\n');
  const blocks: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const raw = lines[i];
    const trimmed = raw.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Markdown table detection
    if (trimmed.startsWith('|') && i + 1 < lines.length && /^\|[\s:-]+\|/.test(lines[i + 1].trim())) {
      const parseRow = (rowStr: string) =>
        rowStr
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((c) => c.trim());

      const headers = parseRow(trimmed);
      i += 2; // skip header & separator
      const bodyRows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        bodyRows.push(parseRow(lines[i]));
        i++;
      }
      blocks.push(
        <div key={`tbl-${i}`} className="prose-table-wrap">
          <table className="prose-table">
            <thead>
              <tr>
                {headers.map((h, hi) => (
                  <th key={hi}>{renderInline(h, `th-${i}-${hi}`)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {bodyRows.map((row, ri) => (
                <tr key={ri}>
                  {row.map((cell, ci) => (
                    <td key={ci}>{renderInline(cell.replace(/<br\s*\/?>/gi, ' · '), `td-${i}-${ri}-${ci}`)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    // Headings
    const hMatch = trimmed.match(/^(#{1,3})\s+(.+)$/);
    if (hMatch) {
      blocks.push(
        <div key={`h-${i}`} className="prose-heading">
          {renderInline(hMatch[2], `h-${i}`)}
        </div>,
      );
      i++;
      continue;
    }

    // Bullet / numbered lists
    if (/^([-*•]|\d+\.)\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^([-*•]|\d+\.)\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^([-*•]|\d+\.)\s+/, ''));
        i++;
      }
      blocks.push(
        <ul key={`ul-${i}`} className="prose-list">
          {items.map((it, li) => (
            <li key={li}>{renderInline(it, `li-${i}-${li}`)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    // Regular paragraph
    const paraLines: string[] = [trimmed];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith('|') &&
      !lines[i].trim().startsWith('#') &&
      !/^([-*•]|\d+\.)\s+/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    blocks.push(
      <p key={`p-${i}`} className="prose-para">
        {renderInline(paraLines.join(' '), `p-${i}`)}
      </p>,
    );
  }

  return <div className="markdown-prose">{blocks}</div>;
};
