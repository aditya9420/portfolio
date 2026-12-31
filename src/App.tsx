import { Farm, Finance, Chat } from './Visuals';
import { useEffect, useState } from 'react';
import { ProjectPage } from './ProjectPage';
import { DETAILS } from './data/details';
import { PORTFOLIO_DATA as D } from './data/portfolioData';

const VISUALS = [Chat, Farm, Finance];
const gold = 'text-[#e7c08b]';
const TINTS = ['#8b7bff', '#34d399', '#e7c08b'];
const CHIPS = [['React', 'left-0 top-[18%]'], ['FastAPI', 'right-0 top-[8%]'], ['Node.js', 'left-[4%] top-[68%]'], ['Gemini API', 'right-[2%] top-[58%]']];
const spot = (e: React.PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
};

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="reveal scroll-mt-24 py-20">
      <h2 className="mb-10 text-4xl font-semibold md:text-5xl">{title}</h2>
      {children}
    </section>
  );
}

export default function App() {
  const p = D.profile;
  const [hash, setHash] = useState(location.hash);
  const [active, setActive] = useState('top');
  const [copied, setCopied] = useState(false);
  const copy = () => navigator.clipboard?.writeText(p.email).then(() => setCopied(true), () => {});
  useEffect(() => {
    const onHash = () => setHash(location.hash);
    addEventListener('hashchange', onHash);
    return () => removeEventListener('hashchange', onHash);
  }, []);
  const open = DETAILS.findIndex((d) => hash === `#project-${d.slug}`);
  useEffect(() => {
    if (open >= 0) scrollTo({ top: 0, behavior: 'instant' });
    else if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash, open]);
  useEffect(() => {
    document.title = open >= 0 ? `${D.projects[open].title} | ${p.name}` : `${p.name} | Full-stack developer`;
    const seen = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -54% 0px' },
    );
    ['top', 'work', 'about', 'contact'].forEach((id) => { const el = document.getElementById(id); if (el) seen.observe(el); });
    return () => seen.disconnect();
  }, [open, p.name]);
  return (
    <>
      <div aria-hidden className="progress" />
      <nav className="fixed inset-x-0 top-4 z-20 mx-auto flex w-fit gap-1 rounded-full border border-white/10 bg-[#090a0d]/75 p-1.5 text-sm backdrop-blur-xl">
        {[['Home', 'top'], ['Work', 'work'], ['About', 'about'], ['Contact', 'contact']].map(([t, id]) => (
          <a key={id} href={`#${id}`} aria-current={(open >= 0 ? 'work' : active) === id ? 'true' : undefined} className="rounded-full px-4 py-2 text-white/70 transition-colors hover:bg-white/10 hover:text-white aria-[current]:bg-white/10 aria-[current]:text-[#e7c08b]">{t}</a>
        ))}
      </nav>

      {open >= 0 ? <ProjectPage key={open} index={open} Visual={VISUALS[open]} /> : (<>
      <header id="top" className="relative flex min-h-screen flex-col items-center overflow-hidden px-4 pt-20 text-center">
        <div aria-hidden className="halo absolute left-1/2 top-24 h-[46rem] w-[46rem] -translate-x-1/2" />
        <h1 className="name relative text-[17vw] font-bold leading-none md:text-[min(8rem,17vh)]">{p.name.split(' ')[0]}<span className="block text-[0.6em] font-light">{p.name.split(' ')[1]}</span></h1>
        <div className="relative -mt-4 flex w-full max-w-xl justify-center">
          <div aria-hidden className="ring h-[92%]" />
          <img src="cutout.webp" alt={`Portrait of ${p.name}`} className="fade rise relative h-[min(22rem,36vh)] w-auto object-contain md:h-[min(28rem,38vh)]" />
          {CHIPS.map(([t, pos], i) => (
            <span key={t} aria-hidden style={{ animationDelay: `${i * -1.3}s` }} className={`chip rounded-full border border-white/15 bg-[#12131a]/80 px-4 py-2 text-xs shadow-xl backdrop-blur md:text-sm ${pos}`}>{t}</span>
          ))}
        </div>
        <div className="rise relative mt-3 pb-10">
          <p className="text-lg text-white/80 md:text-2xl">Full-stack developer, graduating 2027</p>
          <p className="mx-auto mt-3 max-w-xl text-white/55">I build web and mobile apps for everyday problems, from a farming app in Marathi to voice conversations with AI.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a className="btn btn-main" href="#work">View my work</a>
            <a className="btn" href={p.resumePdf} download>Download resume</a>
          </div>
        </div>
      </header>

      <div aria-hidden className="overflow-hidden border-y border-white/10 py-5">
        <div className="marquee">
          {[0, 1].map((n) => (
            <div key={n} className="flex shrink-0">
              {D.skills.flatMap((c) => c.skills).map((s) => <span key={s.name} className="whitespace-nowrap px-6 text-xl font-semibold text-white/40">{s.name} <span className="pl-10 text-[#e7c08b]">✦</span></span>)}
            </div>
          ))}
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-5">
        <Section id="work" title="Selected work">
          <div className="space-y-6">
            {D.projects.map((x, i) => {
              const Visual = VISUALS[i];
              return (
                <article key={x.title} onPointerMove={spot} style={{ '--tint': TINTS[i] } as React.CSSProperties} className="glass tint lift reveal grid items-center gap-10 p-6 md:grid-cols-2 md:p-12">
                  <div className={i % 2 ? 'md:order-2' : ''}>
                    <span className="text-6xl font-bold opacity-30" style={{ color: TINTS[i] }}>0{i + 1}</span>
                    <h3 className="mt-2 text-3xl font-semibold md:text-4xl">{x.title}</h3>
                    {x.status && <p className={`mt-1 ${gold}`}>{x.status}</p>}
                    <p className="mt-4 text-lg text-white/65">{x.description}</p>
                    <div className="mt-6 flex flex-wrap gap-2">{x.stack.map((s) => <span key={s} className="rounded-full border border-white/10 px-3 py-1 text-sm">{s}</span>)}</div>
                    <a className="btn mt-6 inline-block" href={`#project-${DETAILS[i].slug}`}>See project</a>
                  </div>
                  <Visual />
                </article>
              );
            })}
          </div>
        </Section>

        <Section id="about" title="Experience and skills">
          <div className="grid gap-6 md:grid-cols-5">
            <div className="glass p-8 md:col-span-3">
              {D.experiences.map((e) => (
                <div key={e.company} className="relative border-l border-[#e7c08b]/40 pb-6 pl-5 last:pb-0">
                  <span aria-hidden className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full bg-[#e7c08b] shadow-[0_0_14px_#e7c08b]" />
                  <h3 className="text-xl font-semibold">{e.role}</h3>
                  <p className={gold}>{e.company}, {e.period}</p>
                  {e.type === 'internship' && <ul className="mt-2 list-disc pl-4 text-white/65">{e.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
                </div>
              ))}
            </div>
            <div className="glass space-y-6 p-8 md:col-span-2">
              {D.skills.map((c) => (
                <div key={c.category}>
                  <h3 className="mb-2 font-semibold">{c.category}</h3>
                  <div className="flex flex-wrap gap-2">{c.skills.map((s) => <span key={s.name} className="rounded-full bg-white/[.07] px-3 py-1 text-sm">{s.name}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="glass p-8">
              <h3 className="mb-4 text-2xl font-semibold">Education</h3>
              {D.education.map((e) => (
                <p key={e.degree} className="mb-4">{e.degree}<span className="block text-sm text-white/55">{e.institution}. {e.period}{e.score && `, ${e.score}`}</span></p>
              ))}
            </div>
            <div className="glass p-8">
              <h3 className="mb-4 text-2xl font-semibold">Certificates</h3>
              <ul>
                {D.certifications.map((c) => (
                  <li key={c.id} className="flex justify-between gap-3 border-b border-white/10 py-2 last:border-0">
                    <span>{c.name}<span className="block text-sm text-white/55">{c.issuer}</span></span>
                    {c.file ? <a className={`${gold} self-center`} href={encodeURI(c.file)} target="_blank" rel="noreferrer" aria-label={`View ${c.name}`}>View</a>
                      : ['tata-genai', 'deloitte-analytics'].includes(c.id) && <span className="self-center rounded-full border border-dashed border-white/25 px-3 py-1 text-xs text-white/50">Coming soon</span>}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>
      </main>

      </>)}

      <footer id="contact" className="relative overflow-hidden px-5 py-32 text-center">
        <div aria-hidden className="halo absolute left-1/2 top-1/2 h-[30rem] w-[50rem] -translate-x-1/2 -translate-y-1/2" />
        <div className="relative">
          <h2 className="text-4xl font-semibold md:text-6xl">Hiring a developer?</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a className="btn btn-main" href={`mailto:${p.email}`}>Email me</a>
            <button className="btn" onClick={copy} aria-live="polite">{copied ? 'Email copied' : 'Copy email'}</button>
            <a className="btn" href={p.github}>GitHub</a>
            <a className="btn" href={p.linkedin}>LinkedIn</a>
          </div>
          <p className="mt-6 text-white/60">{p.email}</p>
          <a href="#top" className="mt-10 inline-block text-sm text-white/50 hover:text-white">Back to top</a>
        </div>
      </footer>
    </>
  );
}
