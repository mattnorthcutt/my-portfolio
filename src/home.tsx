import { diy, modforge, mealmate, kindquest, githubUrl, linkedinUrl } from './data'
import { Layout, ProjectLinks, Screenshot, Stack, render } from './layout'

render(<Layout>
  <section className="wrap hero">
    <p className="eyebrow">Software developer</p>
    <h1>Matthew Northcutt</h1>
    <p className="lede">I build web applications with C#, ASP.NET Core, React, and TypeScript. My projects cover API design, relational data, and the work it takes to ship a release.</p>
    <div className="actions"><a className="button" href="#work">View selected work <span aria-hidden="true">↓</span></a><a href={githubUrl}>GitHub profile</a></div>
  </section>

  <section id="work" className="wrap section">
    <h2>Selected work</h2>
    <div className="featured">
      {[diy, modforge].map(project => <article className="feature" key={project.name}>
        <div>
          <p className="eyebrow">{project.role}</p>
          <h3>{project.name}</h3>
          <p>{project.summary}</p>
          <Stack items={project.stack} />
          <ProjectLinks project={project} />
        </div>
        {project.screenshot && <Screenshot {...project.screenshot} eager={project === diy} />}
      </article>)}
    </div>
    <h2 className="more-heading">More projects</h2>
    <div className="grid gap-5 md:grid-cols-2">
      {[mealmate, kindquest].map(project => <article className="feature compact" key={project.name}>
        <div>
          <p className="eyebrow">{project.role}</p>
          <h3>{project.name}</h3>
          <p>{project.summary}</p>
          <Stack items={project.stack} />
          <ProjectLinks project={project} />
          {project === kindquest && <div className="actions"><a href={project.source + '/pull/71'}>Task CRUD PR</a><a href={project.source + '/pull/73'}>Project joining PR</a></div>}
        </div>
        {project.screenshot && <Screenshot {...project.screenshot} />}
      </article>)}
    </div>
  </section>

  <section id="about" className="wrap section info">
    <h2>About</h2>
    <p>I’m a Nashville Software School graduate interested in full-stack and .NET development. I work with C#, ASP.NET Core, React, TypeScript, JavaScript, SQL, PostgreSQL, and EF Core. I’m building independence with integration testing and deployment by revisiting and reproducing parts of my shipped work.</p>
  </section>

  <section id="contact" className="wrap section info">
    <h2>Contact</h2>
    <p>I’m open to software development opportunities. Reach me on LinkedIn or browse my work on GitHub.</p>
    <div className="actions"><a className="button" href={linkedinUrl}>Connect on LinkedIn</a><a href={githubUrl}>Browse GitHub</a></div>
  </section>
</Layout>)
