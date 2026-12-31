import { Fragment, type ReactNode } from 'react';

/**
 * The small markup the CMS headings use, so the owner can keep the brand's two accent styles
 * without touching code:
 *
 *   *text*  → the pink script font
 *   _text_  → the italic serif
 *   new line → a line break
 *
 * Anything else is plain text.
 */
const TOKEN = /(\*[^*]+\*|_[^_]+_)/g;

export function inline(text: string, scriptClass = 'script'): ReactNode[] {
  return text
    .split(TOKEN)
    .filter((part) => part !== '')
    .map((part, i) => {
      if (part.length > 2 && part.startsWith('*') && part.endsWith('*')) {
        return (
          <span key={i} className={scriptClass}>
            {part.slice(1, -1)}
          </span>
        );
      }
      if (part.length > 2 && part.startsWith('_') && part.endsWith('_')) {
        return <em key={i}>{part.slice(1, -1)}</em>;
      }
      return <Fragment key={i}>{part}</Fragment>;
    });
}

/** The lines of a heading, each already parsed for inline accents. */
export function lines(text: string | undefined, scriptClass = 'script'): ReactNode[][] {
  if (!text) return [];
  return text.split('\n').map((line) => inline(line, scriptClass));
}

/** A whole heading: lines joined with <br>. */
export function Rich({ text, scriptClass = 'script' }: { text?: string; scriptClass?: string }) {
  if (!text) return null;
  const parsed = lines(text, scriptClass);
  return (
    <>
      {parsed.map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {line}
        </Fragment>
      ))}
    </>
  );
}
