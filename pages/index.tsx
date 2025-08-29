import Header from '../components/Header'
import Section from '../components/Section'
import ExperienceCard from '../components/ExperienceCard'

export default function Home(){
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Header />
      <main>
        <Section id="about" title="About Me" subtitle="UI Architect & Frontend Lead">
          <div className="card p-6">
            <p>UI Architect with 15+ years of experience building scalable frontends. I specialise in React, TypeScript, design systems, micro-frontends, and performance optimization. I have led cross-functional teams at LTI and TCS and collaborated closely with backend teams using Node.js, Python, and Spring Boot.</p>
          </div>
        </Section>

        <Section id="tech" title="Tech Stack" subtitle="Core technologies I work with">
          <div className="card p-6">
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <h3 className="font-semibold">Frontend</h3>
                <p className="muted">React, Next.js, Angular.js, Redux, TypeScript, JavaScript, HTML5, CSS3, Tailwind, Bootstrap, Reactstrap</p>
              </div>
              <div>
                <h3 className="font-semibold">State & Data</h3>
                <p className="muted">Context API, Redux Toolkit, Redux Saga, Redux Thunk, React Query, REST, GraphQL</p>
              </div>
              <div>
                <h3 className="font-semibold">Charts & Visualization</h3>
                <p className="muted">Recharts, D3.js, Highcharts, react-chartjs-2</p>
              </div>
              <div>
                <h3 className="font-semibold">Backend & Cloud</h3>
                <p className="muted">Node.js, Python, Java (Spring Boot basic), Vercel, Netlify, AWS (basic)</p>
              </div>
            </div>
          </div>
        </Section>

        <Section id="projects" title="Highlighted Projects" subtitle="Selected work and outcomes (safe to share)">
          <div className="grid gap-6">
            <ExperienceCard
              title="Enterprise Analytics Dashboard"
              company="LTI"
              period="2023–2024"
              problem="Multiple siloed modules and inconsistent UI leading to poor developer velocity and slow user flows."
              role="Led UI architecture and created a reusable design system; standardized tokens and components."
              tech={["React","TypeScript","Redux Toolkit","Storybook"]}
              outcomes={["Reduced UI defects by 30%","Faster feature delivery across teams","Improved accessibility scores"]}
            />

            <ExperienceCard
              title="Micro-frontend Modernization"
              company="TCS"
              period="2021–2023"
              problem="Monolithic frontend blocking parallel delivery and causing long release cycles."
              role="Defined module federation approach, set contracts and CI pipelines for independent deploys."
              tech={["React","Module Federation","Nx","CI/CD"]}
              outcomes={["Enabled independent releases for 5+ teams","Shortened release cycles by 60%"]}
            />

            <ExperienceCard
              title="Performance Revamp for Legacy Product"
              company="Previous Employer"
              period="2018–2020"
              problem="Slow initial load times and large JS bundles impacting KPIs."
              role="Audited performance, implemented code-splitting, lazy-loading, and caching strategies."
              tech={["React","Webpack","Lighthouse"]}
              outcomes={["FCP improved from ~4s to ~1.8s","Bundle sizes reduced by ~40%"]}
            />

            <ExperienceCard
              title="Design System & Developer Experience"
              company="Previous Employer"
              period="2016–2018"
              problem="Inconsistent components across products and duplicated CSS/UX patterns."
              role="Built a centralized component library and onboarding docs to accelerate new team members."
              tech={["React","TypeScript","Bootstrap","Storybook"]}
              outcomes={["Developer onboarding time cut by 50%","Consistent UX across products"]}
            />
          </div>
        </Section>

        <Section id="contact" title="Contact" subtitle="Let’s connect">
          <div className="card p-6">
            <p>Email: <a href="mailto:shilpa.pendharkar@example.com" className="underline">shilpa.pendharkar@example.com</a></p>
            <p className="mt-2">LinkedIn: <a href="https://linkedin.com/in/shilpapendharkar" className="underline">linkedin.com/in/shilpapendharkar</a></p>
            <p className="mt-2">Download resume: <a href="/Shilpa_Pendharkar_Resume.pdf" className="border rounded-xl px-3 py-1">Resume</a></p>
          </div>
        </Section>
      </main>

      <footer className="border-t mt-16">
        <div className="container-page py-8 text-sm text-gray-600 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© 2025 Shilpa Pendharkar</p>
          <p className="muted">Built with Next.js & Tailwind</p>
        </div>
      </footer>
    </div>
  )
}
