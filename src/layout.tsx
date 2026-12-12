import type { ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { asset, githubUrl, homeUrl, linkedinUrl, type Project } from './data'
import './styles.css'

export function render(page: ReactNode) {
  createRoot(document.getElementById('root')!).render(page)
}

export function Layout({ children }: { children: ReactNode }) {
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="header">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-5">
        <a className="brand" href={homeUrl}>Matthew Northcutt</a>
        <nav aria-label="Main navigation" className="flex flex-wrap gap-x-6 gap-y-2">
          <a href={homeUrl + '#work'}>Work</a>
          <a href={homeUrl + '#about'}>About</a>
          <a href={homeUrl + '#contact'}>Contact</a>
        </nav>
      </div>
    </header>
    <main id="main" tabIndex={-1}>{children}</main>
    <footer className="footer">
      <div className="wrap flex flex-wrap justify-between gap-4 py-7">
        <span>Matthew Northcutt</span>
        <div className="flex gap-5"><a href={githubUrl}>GitHub</a><a href={linkedinUrl}>LinkedIn</a></div>
      </div>
    </footer>
  </>
}

export function Stack({ items }: { items: readonly string[] }) {
  return <ul className="stack" aria-label="Technologies">{items.map(item => <li key={item}>{item}</li>)}</ul>
}

export function ProjectLinks({ project, includeCase = true }: { project: Project; includeCase?: boolean }) {
  return <div className="actions">
    {includeCase && project.casePath && <a className="button" href={homeUrl + project.casePath}>Read {project.name} case study <span aria-hidden="true">↗</span></a>}
    <a href={project.source}>{project.name} source</a>
    {project.demo && <a href={project.demo.url}>{project.demo.label}</a>}
  </div>
}

export function Screenshot({ file, alt, eager = false }: { file: string; alt: string; eager?: boolean }) {
  return <img className="shot" src={asset(file)} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
}

export function CaseStudy({ project, children }: { project: Project; children: ReactNode }) {
  return <Layout>
    <article className="wrap case">
      <a href={homeUrl + '#work'}>← Selected work</a>
      <p className="eyebrow mt-8">{project.role}</p>
      <h1>{project.name}</h1>
      <p className="lede">{project.summary}</p>
      <Stack items={project.stack} />
      <ProjectLinks project={project} includeCase={false} />
      {project.screenshot && <figure className="my-10"><Screenshot {...project.screenshot} eager /></figure>}
      <div className="prose-flow">{children}</div>
    </article>
  </Layout>
}
