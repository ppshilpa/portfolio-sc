export default function Section({ id, title, subtitle, children }: { id?: string; title: string; subtitle?: string; children: React.ReactNode }){
  return (
    <section id={id} className="container-page py-12 sm:py-16">
      <div className="flex items-end justify-between mb-6">
        <div>
          <h2 className="section-title">{title}</h2>
          {subtitle && <p className="muted mt-1 max-w-2xl">{subtitle}</p>}
        </div>
      </div>
      {children}
    </section>
  )
}
