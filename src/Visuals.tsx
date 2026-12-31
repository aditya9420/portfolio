import { useState } from 'react';
import { parseNotification } from './parseNotification';

const phone = 'rounded-[2rem] border border-white/15 bg-[#0d0f14] p-4 shadow-2xl';

export function Farm() {
  return (
    <div className="flex items-start justify-center gap-4">
      {[['farmtrack-1.webp', 'FarmTrack home screen with AI assistant and weather forecast'], ['farmtrack-2.webp', 'FarmTrack crop disease diagnosis screen']].map(([src, alt], i) => (
        <img key={src} src={src} alt={alt} loading="lazy" className={`w-[46%] max-w-[13rem] rounded-[1.6rem] border-4 border-white/15 shadow-2xl ${i ? 'mt-8' : ''}`} />
      ))}
    </div>
  );
}

const PAYMENTS = ['Rs.240 paid to Chai Point via UPI', 'Rs.1,199 paid to City Mobile via UPI', 'Rs.85 paid to Metro Bus via UPI'];

export function Finance() {
  const [n, setN] = useState(1);
  const rows = PAYMENTS.slice(0, n).map((t) => parseNotification(t)!);
  return (
    <div className={`${phone} mx-auto max-w-xs text-sm`}>
      <p className="text-white/50">Spent today, sample data</p>
      <p aria-live="polite" className="text-4xl font-semibold text-[#e7c08b]">₹{rows.reduce((s, r) => s + r.amount, 0).toLocaleString('en-IN')}</p>
      <ul className="my-4 min-h-[7.5rem] space-y-2">
        {rows.map((r) => <li key={r.merchant} className="flex justify-between rounded-xl bg-white/5 p-2"><span>{r.merchant}</span><span>₹{r.amount}</span></li>)}
      </ul>
      <button onClick={() => setN(n === PAYMENTS.length ? 0 : n + 1)} className="w-full rounded-full bg-white/10 py-2">
        {n === PAYMENTS.length ? 'Reset' : 'Simulate a payment'}
      </button>
    </div>
  );
}

export function Chat() {
  return (
    <div aria-hidden className={`${phone} mx-auto max-w-sm space-y-3 text-sm`}>
      <p className="text-center text-white/50">Illustration</p>
      <p className="ml-auto w-fit rounded-2xl bg-[#e7c08b] px-4 py-2 text-black">How does recursion work?</p>
      <p className="w-5/6 rounded-2xl bg-white/10 px-4 py-2">A function that solves a problem by calling itself on a smaller piece.</p>
      <div className="flex h-12 items-center justify-center gap-1">{[30, 60, 90, 50, 100, 70, 40, 80, 55, 30].map((h, i) => <span key={i} style={{ height: `${h}%` }} className="w-1 rounded-full bg-[#e7c08b]/70" />)}</div>
    </div>
  );
}
