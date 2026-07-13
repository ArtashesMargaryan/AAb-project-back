export function isHoneypotTriggered(value?: string | null): boolean {
  return typeof value === 'string' && value.trim().length > 0;
}
