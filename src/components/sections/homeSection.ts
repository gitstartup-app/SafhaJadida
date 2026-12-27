export function homeSectionHref(id: string, onHome: boolean): string {
  return onHome ? `#${id}` : `/#${id}`;
}

export function goToHomeSection(
  event: { preventDefault: () => void },
  id: string,
  onHome: boolean,
) {
  if (!onHome) {
    event.preventDefault();
    window.location.assign(`/#${id}`);
    return;
  }

  const target = document.getElementById(id);
  if (!target) return;
  event.preventDefault();
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  const hash = `#${id}`;
  if (window.location.hash !== hash) {
    window.history.pushState(null, "", hash);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  }
}
