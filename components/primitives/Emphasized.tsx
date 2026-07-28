import { Fragment } from "react";

/**
 * Renders `text` with `fragment` set in serif italic — the roman/italic
 * contrast the editorial voice is built on ("Hemanth *Polineni*").
 * Falls back to plain text when the fragment is absent or not found.
 */
export function Emphasized({ text, fragment }: { text: string; fragment?: string }) {
  if (!fragment) return <>{text}</>;

  const at = text.indexOf(fragment);
  if (at === -1) return <>{text}</>;

  return (
    <Fragment>
      {text.slice(0, at)}
      <em className="serif-italic">{fragment}</em>
      {text.slice(at + fragment.length)}
    </Fragment>
  );
}
