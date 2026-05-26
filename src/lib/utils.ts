/**
 * Lightweight className joiner. Filters out falsy values and joins the rest
 * with a single space. Dependency-free (no clsx / tailwind-merge needed).
 */
export function cn(
  ...inputs: Array<string | number | false | null | undefined>
): string {
  return inputs.filter(Boolean).join(" ");
}
