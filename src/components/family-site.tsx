"use client";

import { useEffect, useRef } from "react";

type FamilySiteProps = {
  sites: readonly { href: string; label: string }[];
};

export function FamilySite({ sites }: FamilySiteProps) {
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const details = detailsRef.current;
    if (!details) return;

    const closeOnOutsideClick = (event: MouseEvent) => {
      if (details.open && event.target instanceof Node && !details.contains(event.target)) {
        details.open = false;
      }
    };

    const closeOnEscape = (event: KeyboardEvent) => {
      if (details.open && event.key === "Escape") {
        const restoreFocus = details.contains(document.activeElement);
        details.open = false;
        if (restoreFocus) details.querySelector("summary")?.focus();
      }
    };

    document.addEventListener("click", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("click", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  return (
    <details
      className="family-site"
      ref={detailsRef}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          event.currentTarget.open = false;
        }
      }}
    >
      <summary>Family Site</summary>
      <ul className="family-site-list">
        {sites.map(({ href, label }) => (
          <li key={href}>
            <a href={href} target="_blank" rel="noreferrer noopener">{label}</a>
          </li>
        ))}
      </ul>
    </details>
  );
}
