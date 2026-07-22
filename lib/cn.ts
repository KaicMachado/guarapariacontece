/**
 * Concatena classes condicionalmente.
 * Versão mínima (sem dependência externa) — suficiente para as variantes
 * dos componentes de /components/ui.
 */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}
