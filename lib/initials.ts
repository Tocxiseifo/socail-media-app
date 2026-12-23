export function getInitials(displayName: string | null | undefined): string {
  const name = displayName?.trim();
  if (!name) return "?";

  const initials = name
    .split(/\s+/)
    .map((part) => part.charAt(0).toUpperCase())
    .slice(0, 2)
    .join("");

  return initials || "?";
}
