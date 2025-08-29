interface ExpProps { title: string; company?: string; period?: string; problem?: string; role?: string; tech?: string[]; outcomes?: string[] }
export default function ExperienceCard({ title, company, period, problem, role, tech = [], outcomes = [] }: ExpProps){
  return (
    <article className="card p-5 space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-semibold">{title}</h3>
        <div className="text-sm muted">{company} {period && `• ${period}`}</div>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <p className="text-sm uppercase tracking-wide muted mb-1">Problem</p>
          <p>{problem}</p>
        </div>
        <div>
          <p className="text-sm uppercase tracking-wide muted mb-1">Role</p>
          <p>{role}</p>
        </div>
      </div>
      <div className="flex flex-wrap">
        {tech.map(t => (<span key={t} className="badge border-gray-200 bg-gray-50 text-gray-700 mr-2 mb-2">{t}</span>))}
      </div>
      <ul className="list-disc pl-6 space-y-1">
        {outcomes.map((o,i)=> (<li key={i}>{o}</li>))}
      </ul>
    </article>
  )
}
