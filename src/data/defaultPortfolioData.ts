import { ArticleItem, ProjectItem, SiteProfile } from '../types/portfolio';

export const DEFAULT_PROFILE: SiteProfile = {
  fullName: 'Gideon Katwa',
  professionalTitle: 'Creative Software Developer',
  headline: 'Turning ideas into interactive digital experiences.',
  introBio:
    'I am Gideon Katwa — a full-stack software developer blending structured backend engineering with expressive, interactive web interfaces.',
  interestsSummary:
    'Passionate about modern JavaScript and React architectures, Python and Java services, REST APIs, and crafting responsive digital products that solve real problems.',
  profileImageUrl: '/assets/aistudio/graduation_image_c911b116.png',
  availabilityEnabled: true,
  availabilityLabel: 'Open to software engineering roles & creative builds',
  cvDownloadUrl: '',
  contactEmail: '',
  githubUrl: '',
  linkedinUrl: '',
  whatsappUrl: '',
  locationLabel: 'Available for remote & on-site collaborations',
  aboutSections: {
    personalIntro:
      'Hello — I am Gideon Katwa, a software developer driven by curiosity, clean engineering practices, and building meaningful interactive products from concept to production.',
    education:
      'Editable section: Add your academic background, computer science studies, technical coursework, or learning milestones here anytime via the Studio Admin.',
    experience:
      'Editable section: Outline your internships, freelance engineering engagements, open-source work, or collaborative software builds here as your career grows.',
    careerGoals:
      'Growing into a versatile full-stack engineer and creative technologist capable of taking ambitious ideas from database modeling and API design through to expressive user experiences.',
    philosophy:
      'Great software respects both the person using it and the next developer reading the code. I prioritize clarity, thoughtful motion, maintainable architecture, and steady iteration.',
    personalInterests:
      'Outside of building applications, I explore interactive web graphics, study modern API patterns, refine developer tooling, and document lessons learned in my technical journal.',
  },
  skillCategories: [
    {
      id: 'frontend',
      title: 'Frontend Development',
      description: 'Crafting expressive, responsive, component-driven web interfaces.',
      skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Responsive Web Design'],
    },
    {
      id: 'backend',
      title: 'Backend Development',
      description: 'Structuring server logic, APIs, and reliable application workflows.',
      skills: ['Python', 'Java', 'REST APIs', 'Laravel fundamentals'],
    },
    {
      id: 'tools',
      title: 'Tools & Technologies',
      description: 'Version control, developer environments, and structured data persistence.',
      skills: ['Git', 'GitHub', 'VS Code', 'Database technologies'],
    },
  ],
};

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: 'sample-fullstack-workspace',
    slug: 'sample-fullstack-workspace',
    title: 'Full-Stack Task & Workflow Portal (Sample Template)',
    summary:
      'Editable sample project showcasing a responsive React frontend connected to a structured REST API and relational database layer.',
    category: 'Full-Stack',
    technologies: ['React.js', 'JavaScript', 'CSS3', 'Python', 'REST APIs'],
    features: [
      'Responsive multi-view dashboard layout across desktop and mobile',
      'Structured REST endpoints for creating, filtering, and updating records',
      'Client-side form validation with clear inline feedback states',
      'Modular component architecture designed for maintainability',
    ],
    screenshotUrl: '/src/assets/images/project_fullstack_preview_1796926358800.jpg',
    githubUrl: '',
    liveUrl: '',
    isSampleTemplate: true,
    challenge:
      'Sample placeholder: Describe the core user problem or technical bottleneck this application was built to solve, along with performance or usability constraints.',
    implementation:
      'Sample placeholder: Detail how the React component hierarchy, state management, REST API contracts, and database schema were structured to keep the codebase modular.',
    outcome:
      'Sample placeholder: Summarize the working deliverables, technical lessons learned, and next iterations planned for this project. Edit or replace this entry in the Admin Studio.',
    featured: true,
    published: true,
    sortOrder: 1,
  },
  {
    id: 'sample-rest-api-gateway',
    slug: 'sample-rest-api-gateway',
    title: 'Structured REST API & Auth Service (Sample Template)',
    summary:
      'Editable sample backend architecture template focused on clean endpoint routing, payload validation, and predictable JSON error contracts.',
    category: 'Backend & APIs',
    technologies: ['Python', 'Java', 'REST APIs', 'Database technologies', 'Git'],
    features: [
      'Predictable resource-oriented HTTP routes and status codes',
      'Schema validation and defensive input sanitization',
      'Consistent JSON error responses for seamless frontend integration',
      'Clear developer documentation and modular controller separation',
    ],
    screenshotUrl: '/src/assets/images/project_api_preview_1796926359096.jpg',
    githubUrl: '',
    liveUrl: '',
    isSampleTemplate: true,
    challenge:
      'Sample placeholder: Explain how inconsistent API payloads and tight coupling between routes and persistence logic make backend services brittle over time.',
    implementation:
      'Sample placeholder: Document the layered architecture separating route handlers, service validation, and database queries with clear environment configuration.',
    outcome:
      'Sample placeholder: Highlight improved maintainability, clean testability, and straightforward integration with modern frontend clients.',
    featured: true,
    published: true,
    sortOrder: 2,
  },
  {
    id: 'sample-api-docs-workbench',
    slug: 'sample-api-docs-workbench',
    title: 'Interactive API Explorer & Docs UI (Sample Template)',
    summary:
      'Editable sample frontend engineering template demonstrating clean typography, keyboard-friendly navigation, and responsive layout grids.',
    category: 'Frontend UI',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Responsive Web Design'],
    features: [
      'Clean dark-mode typographic hierarchy optimized for reading technical specs',
      'Interactive endpoint filtering and live request/response formatting',
      'Accessible keyboard focus navigation and mobile-first breakpoints',
      'Zero external bloat with fast initial bundle rendering',
    ],
    screenshotUrl: '/src/assets/images/project_commerce_preview_1796926359575.jpg',
    githubUrl: '',
    liveUrl: '',
    isSampleTemplate: true,
    challenge:
      'Sample placeholder: Technical documentation often feels cramped on smaller viewports or overwhelms readers with cluttered sidebars.',
    implementation:
      'Sample placeholder: Built with semantic HTML5 landmarks, responsive CSS Grid/Flexbox containers, and reusable React panels.',
    outcome:
      'Sample placeholder: Demonstrates high readability, consistent spacing, and an accessible developer experience across devices.',
    featured: true,
    published: true,
    sortOrder: 3,
  },
];

export const DEFAULT_ARTICLES: ArticleItem[] = [
  {
    id: 'designing-predictable-rest-apis',
    slug: 'designing-predictable-rest-apis',
    title: 'Designing Predictable REST APIs: Contracts, Validation, and Error Handling',
    excerpt:
      'Practical principles for structuring clean REST endpoints, consistent JSON error payloads, and defensive input validation across Python and Java backends.',
    category: 'APIs & Integrations',
    tags: ['REST APIs', 'Python', 'Backend', 'Architecture'],
    coverImageUrl: '/src/assets/images/blog_cover_architecture_1796926359714.jpg',
    featured: true,
    published: true,
    readingTimeMinutes: 6,
    authorName: 'Gideon Katwa',
    publishedDate: '2026-11-18',
    content: `## Why Predictable API Contracts Matter

Every frontend interface is only as reliable as the API beneath it. When endpoints return inconsistent shapes or vague HTTP status codes, client applications quickly accumulate defensive workarounds.

Designing a predictable REST API comes down to three habits: resource-oriented URLs, strict boundary validation, and uniform error envelopes.

## Resource Naming & HTTP Semantics

Keep endpoints centered around nouns rather than verbs, and let standard HTTP methods express the intent of the operation.

\`\`\`python
# Example: FastAPI / Flask style resource endpoints
from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel, Field

router = APIRouter(prefix="/api/v1/projects", tags=["projects"])

class ProjectCreate(BaseModel):
    title: str = Field(..., min_length=3, max_length=120)
    category: str = Field(..., min_length=2, max_length=60)
    published: bool = False

@router.post("/", status_code=status.HTTP_201_CREATED)
def create_project(payload: ProjectCreate):
    # Validation happens automatically before business logic runs
    return {"data": payload.model_dump(), "status": "created"}
\`\`\`

### Choosing the Right Status Codes

- **200 OK** for successful reads or updates returning a body.
- **201 Created** when a new resource is persisted.
- **400 / 422** when request validation fails, accompanied by field-level details.
- **404 Not Found** when the requested identifier does not exist.

## Uniform Error Responses

Frontend developers should never have to guess whether an error lives under \`message\`, \`error\`, or \`detail\`. Standardize a single error payload early in your project:

\`\`\`json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "One or more request fields failed validation.",
    "fields": {
      "email": "Please provide a valid email address."
    }
  }
}
\`\`\`

## Key Takeaways

1. Validate payloads at the edge before touching your database layer.
2. Keep success and error envelopes consistent across every endpoint.
3. Document expected status codes alongside sample payloads so frontend integration stays effortless.`,
  },
  {
    id: 'structuring-maintainable-react-components',
    slug: 'structuring-maintainable-react-components',
    title: 'Structuring Maintainable React Interfaces Without Over-Engineering',
    excerpt:
      'Lessons on keeping React components focused, lifting state deliberately, and avoiding premature abstractions in modern web applications.',
    category: 'JavaScript & React',
    tags: ['React.js', 'JavaScript', 'Frontend', 'UI Architecture'],
    coverImageUrl: '',
    featured: false,
    published: true,
    readingTimeMinutes: 5,
    authorName: 'Gideon Katwa',
    publishedDate: '2026-11-04',
    content: `## Start With Clear Component Boundaries

When building a React interface, it is tempting to split every ten lines of JSX into a separate file—or, at the opposite extreme, leave an entire page in a single 900-line component. The sweet spot sits in grouping components by responsibility.

### Separate Data Fetching From Presentation

When a component manages network loading, error boundaries, and complex layout markup all at once, testing and styling become cumbersome. Extracting clean presentational sections keeps the UI predictable.

\`\`\`tsx
interface FilterBarProps {
  categories: string[];
  activeCategory: string;
  onSelect: (category: string) => void;
}

export function CategoryFilterBar({
  categories,
  activeCategory,
  onSelect,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter items">
      {categories.map((category) => {
        const isActive = category === activeCategory;
        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(category)}
            className={isActive ? 'text-white bg-blue-600' : 'text-slate-400'}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
\`\`\`

## Keep State Close to Where It Is Used

Only lift state to a shared context when multiple distant branches genuinely depend on it. Local UI concerns—such as dropdown open flags, modal inputs, or search drafts—belong right inside the component that owns them.

## Practical Checklist

- Keep props explicit and typed.
- Handle loading, empty, and error states deliberately.
- Respect semantic HTML elements (\`<button>\`, \`<nav>\`, \`<main>\`) for built-in keyboard accessibility.`,
  },
  {
    id: 'database-modeling-fundamentals-for-web-apps',
    slug: 'database-modeling-fundamentals-for-web-apps',
    title: 'Database Modeling Fundamentals: Thinking in Access Patterns',
    excerpt:
      'How understanding query patterns, indexing, and data boundaries shapes cleaner schemas across both relational and document databases.',
    category: 'Backend Development',
    tags: ['Databases', 'Backend', 'SQL', 'Software Engineering'],
    coverImageUrl: '',
    featured: false,
    published: true,
    readingTimeMinutes: 5,
    authorName: 'Gideon Katwa',
    publishedDate: '2026-10-21',
    content: `## Model Around Real Queries

Whether you are designing relational tables in SQL or document collections in NoSQL, schema decisions should reflect how the application actually reads and updates data.

### Avoiding Unbounded Growth

A common early pitfall is embedding unbounded arrays—such as comments, activity logs, or message histories—inside a single parent record. As the array grows, every read pulls unnecessary bytes and updates risk contention.

\`\`\`sql
-- Relational approach: separate child records with an indexed foreign key
CREATE TABLE projects (
  id VARCHAR(64) PRIMARY KEY,
  slug VARCHAR(120) UNIQUE NOT NULL,
  title VARCHAR(120) NOT NULL,
  published BOOLEAN DEFAULT FALSE
);

CREATE INDEX idx_projects_published ON projects (published, slug);
\`\`\`

## Isolate Sensitive Fields

Keep publicly visible portfolio or article records cleanly separated from private user inquiries or account metadata. Separating public data from private records simplifies access control and reduces accidental exposure.

## Summary

- Design collections and tables around your core read and write paths.
- Bound lists and paginate queries early.
- Keep public content and private user submissions isolated.`,
  },
];
