import { modforge } from './data'
import { CaseStudy, render } from './layout'

render(<CaseStudy project={modforge}>
  <section>
    <h2>Managing a vehicle build</h2>
    <p>A build connects a vehicle, a goal, a budget, and the modification parts used to get there. ModForge lets users organize parts with tags and choose whether other signed-in users can see a build in the community view.</p>
  </section>
  <section>
    <h2>Ownership in the database</h2>
    <p>Deleting a shared tag originally affected other users. The design moved tags under the user who owns them. Build records reference owner profiles, parts belong to builds, and the ModTag join entity relates parts to tags. The user relationship gives tag queries an ownership boundary.</p>
  </section>
  <section>
    <h2>Build visibility lives in the API</h2>
    <p>The build detail endpoint permits the owner to read their own build and allows another signed-in user to read a public build. The community endpoint lists public builds. Build updates are scoped to the owner. This keeps direct requests subject to the same visibility rule as navigation through the React app.</p>
    <p><a href={modforge.source + '/blob/main/Controllers/BuildController.cs'}>Read the build controller</a> · <a href={modforge.source + '/blob/main/Controllers/TagController.cs'}>Read the tag controller</a></p>
  </section>
  <section>
    <h2>Deployment and current status</h2>
    <p>The repository documents a Netlify frontend, Render API, and Neon PostgreSQL database. The separate frontend origin requires credentialed requests and matching API configuration. The public sign-in page was checked. Signed-in workflows are pending verification, and the repository documents how to run the project locally.</p>
  </section>
</CaseStudy>)
