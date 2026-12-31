// shortcut: handles only "Rs.<amount> ... to <merchant> via" messages, extend with real bank formats.
export function parseNotification(text: string) {
  const m = text.match(/Rs\.?\s*([\d,]+(?:\.\d+)?).*? to (.+?) via/i);
  return m ? { amount: Number(m[1].replace(/,/g, '')), merchant: m[2] } : null;
}
