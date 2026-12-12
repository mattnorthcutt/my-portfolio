export const homeUrl = import.meta.env.BASE_URL
export const githubUrl = 'https://github.com/mattnorthcutt'
export const linkedinUrl = 'https://www.linkedin.com/in/mattnorthcutt/'
export const asset = (name: string) => `${homeUrl}images/${name}`

type Screenshot = { file: string; alt: string }

export type Project = {
  name: string
  summary: string
  role: string
  stack: readonly string[]
  source: string
  casePath?: string
  screenshot?: Screenshot
  demo?: { url: string; label: string }
}

export const diy: Project = {
  name: 'DIY Project Planner',
  summary: 'A private workspace for project steps, materials, budgets, and reference links. See what is done, what to buy, and what it actually cost.',
  role: 'Personal project · AI-assisted development',
  stack: ['C#', 'ASP.NET Core', 'React', 'TypeScript', 'PostgreSQL'],
  source: `${githubUrl}/diy-project-planner`,
  casePath: 'projects/diy-project-planner/',
  screenshot: { file: 'diy-dashboard.png', alt: 'DIY Project Planner dashboard with project filters and progress summaries' },
  demo: { url: 'https://diy-project-planner.onrender.com/', label: 'Live app (account required)' },
}

export const modforge: Project = {
  name: 'ModForgeFS',
  summary: 'A vehicle build tracker for organizing modifications, tracking parts and costs, and sharing builds with other signed-in users.',
  role: 'Full-stack vehicle build project',
  stack: ['C#', 'ASP.NET Core', 'React', 'EF Core', 'PostgreSQL'],
  source: `${githubUrl}/ModForgeFS`,
  casePath: 'projects/modforge/',
  demo: { url: 'https://modforgefs.netlify.app/', label: 'Open sign-in page' },
}

export const mealmate: Project = {
  name: 'MealMate',
  summary: 'Create meals, organize dated meal plans, and pull recipe suggestions from Spoonacular. My work included meal-plan CRUD and recipe integration.',
  role: 'Frontend and API integration',
  stack: ['React', 'Next.js', 'JavaScript', 'Firebase', 'Spoonacular'],
  source: `${githubUrl}/MealMate`,
  screenshot: { file: 'mealmate-plan.png', alt: 'MealMate view showing a dated meal plan and its assigned meals' },
  demo: { url: 'https://mealmate.netlify.app/', label: 'Open Google sign-in' },
}

export const kindquest: Project = {
  name: 'KindQuest',
  summary: 'A team-built volunteer coordination app. I built frontend task creation, editing, and deletion flows and contributed to project joining.',
  role: 'Team project · Frontend contributions',
  stack: ['React', 'Next.js', 'JavaScript', 'Firebase Auth'],
  source: `${githubUrl}/KindQuest-FE`,
}
