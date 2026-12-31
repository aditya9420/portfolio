import { PORTFOLIO_DATA as D } from './data/portfolioData';
import { DETAILS } from './data/details';

export function ProjectPage({ index, Visual }: { index: number; Visual: () => React.ReactNode }) {
  const x = D.projects[index];
  const d = DETAILS[index];
  const next = (index + 1) % DETAILS.length;
  return (
    <main className="rise mx-auto max-w-4xl px-5 pb-24 pt-28">
      <a href="#work" className="text-[#e7c08b]">Back to all work</a>
      <h1 className="name mt-6 pb-2 text-5xl font-bold md:text-7xl">{x.title}</h1>
      {x.status && <p className="text-[#e7c08b]">{x.status}</p>}
      <p className="mt-5 text-xl text-white/70">{x.description}</p>
      <div className="glass my-10 p-6 md:p-10"><Visual /></div>
      {d.mine && <><h2 className="mb-3 text-2xl font-semibold">My part</h2><p className="mb-10 text-white/70">{d.mine}</p></>}
      <h2 className="mb-4 text-2xl font-semibold">How it works</h2>
      <ol className="grid gap-4 md:grid-cols-2">
        {d.steps.map((s, i) => <li key={s} className="glass reveal p-5"><span className="block text-3xl text-[#e7c08b]">{i + 1}</span>{s}</li>)}
      </ol>
      <div className="mt-8 flex flex-wrap gap-2">{x.stack.map((s) => <span key={s} className="rounded-full border border-white/10 px-3 py-1 text-sm">{s}</span>)}</div>
      <div className="mt-10 flex flex-wrap gap-3">
        {x.repoUrl && <a className="btn btn-main" href={x.repoUrl}>View code</a>}
        <a className="btn" href={`#project-${DETAILS[next].slug}`}>Next: {D.projects[next].title}</a>
      </div>
    </main>
  );
}
