export function isThreeHeroEnabled(search = ""): boolean {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  if (params.get("three") === "0") return false;
  if (params.get("three") === "1") return true;
  return process.env.NEXT_PUBLIC_THREE_HERO !== "0";
}
