"use client";

import { useLayoutEffect } from "react";

/**
 * The App Router writes the server metadata title after hydration and after
 * client navigations. Re-apply the active locale's title until that write settles.
 */
export function usePageMeta(title: string, description: string) {
  useLayoutEffect(() => {
    const apply = () => {
      if (document.title !== title) document.title = title;
      const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
      if (meta && meta.content !== description) meta.content = description;
    };

    apply();
    const titleNode = document.querySelector("title");
    const observer = titleNode ? new MutationObserver(apply) : null;
    observer?.observe(titleNode as Node, { childList: true, characterData: true, subtree: true });
    const stop = window.setTimeout(() => observer?.disconnect(), 1500);

    return () => {
      observer?.disconnect();
      window.clearTimeout(stop);
    };
  }, [title, description]);
}
