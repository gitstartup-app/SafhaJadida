"use client";

import { useLayoutEffect } from "react";

function setMetaContent(selector: string, value: string) {
  document.querySelectorAll<HTMLMetaElement>(selector).forEach((meta) => {
    if (meta.content !== value) meta.content = value;
  });
}

/** Apply the active locale title and description, including social tags. */
export function applyDocumentMeta(title: string, description: string) {
  if (document.title !== title) document.title = title;
  setMetaContent('meta[name="description"]', description);
  setMetaContent('meta[property="og:title"]', title);
  setMetaContent('meta[property="og:description"]', description);
  setMetaContent('meta[name="twitter:title"]', title);
  setMetaContent('meta[name="twitter:description"]', description);
}

/**
 * The App Router writes the server metadata after hydration and after
 * client navigations. Keep re-applying the active locale until this view unmounts.
 */
export function usePageMeta(title: string, description: string) {
  useLayoutEffect(() => {
    const apply = () => applyDocumentMeta(title, description);
    apply();
    const observer = new MutationObserver(apply);
    observer.observe(document.head, { childList: true, characterData: true, subtree: true });
    return () => observer.disconnect();
  }, [title, description]);
}
