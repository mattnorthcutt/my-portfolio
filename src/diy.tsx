import { diy } from './data'
import { CaseStudy, Screenshot, render } from './layout'

const docs = diy.source + '/blob/main/dev-docs/'

render(<CaseStudy project={diy}>
  <section>
    <h2>What I shipped</h2>
    <p>DIY work can pause for weeks. The planner keeps the next step, shopping status, and useful links in the same account. Version 1.0.0 runs on Render and Neon free tiers. I developed it with AI assistance, operated the production restart, and independently walked through the live demo.</p>
    <p><a href={diy.source + '/releases/tag/v1.0.0'}>View the v1.0.0 release</a></p>
  </section>
  <section>
    <h2>Follow one update through the system</h2>
    <p>Marking a material purchased updates the project summary. React sends a typed request to a relative API URL. The ASP.NET Core controller delegates to a service that reads the signed-in user’s Identity claim and queries the material through its owning project. Material costs use fixed precision and retain the distinction between unknown and zero actual cost.</p>
    <figure className="my-6"><Screenshot file="diy-materials.png" alt="Materials workspace with purchase status and estimated and actual costs" /><figcaption>Material tracking with synthetic project data.</figcaption></figure>
    <p>Database constraints cover cases that application validation alone can miss. A composite unique index keeps the same step position from appearing twice in one project, and a check constraint requires a reference link to belong to exactly one project or step.</p>
  </section>
  <section>
    <h2>One origin and disposable containers</h2>
    <p>One Docker image serves the React application and JSON API from the same HTTPS origin. That simplifies the cookie boundary. Writes still require an antiforgery token. PostgreSQL stores certificate-encrypted Data Protection keys so a new container can read session and antiforgery state issued before replacement.</p>
    <p>During deployment the Render probe and the application listener initially used different ports. After aligning them, the application allowlist needed the hostname without the URL scheme. Both fixes were made through configuration on the verified application commit.</p>
  </section>
  <section>
    <h2>Verification and tradeoffs</h2>
    <p>PostgreSQL integration tests cover authentication, data ownership, and important database invariants. Playwright covers desktop and mobile planning flows. The release handoff records a production restart where the prior session and antiforgery token remained valid.</p>
    <p>Free-tier hosting can cold start. Accounts lack self-service recovery, and plans are private to a single account. The public case study links to the test and deployment details.</p>
    <p><a href={docs + 'CASE-STUDY.md'}>Read the repository case study</a> · <a href={docs + 'PRODUCTION.md'}>Read the deployment runbook</a></p>
  </section>
</CaseStudy>)
