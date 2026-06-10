/** Build a tel: href from a human-readable phone string by stripping
 *  everything except digits (and a leading +). */
export function telHref(phone: string): string {
  const cleaned = phone.replace(/[^\d+]/g, "");
  return `tel:${cleaned}`;
}
