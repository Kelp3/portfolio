export interface TechNodeInfo {
  name: string;
  orbit: 'Inner Core' | 'Mid Orbit' | 'Outer Ecosystem';
  accent: '#FF5D22' | '#8B5CF6' | '#C8FF29' | '#00E5FF';
  category: string;
  description: string;
  experience: string;
  focusAreas: string[];
}

export const TECH_UNIVERSE_NODES: TechNodeInfo[] = [
  {
    name: 'JavaScript',
    orbit: 'Inner Core',
    accent: '#C8FF29',
    category: 'Language & Runtime',
    description:
      'Primary language for building interactive client-side experiences, asynchronous API workflows, and dynamic browser state.',
    experience:
      'Applied across modular SPA interfaces, DOM event choreography, form validation pipelines, and asynchronous data fetching.',
    focusAreas: ['ES2022+ Patterns', 'Async / Fetch', 'Modular State'],
  },
  {
    name: 'React',
    orbit: 'Inner Core',
    accent: '#00E5FF',
    category: 'Frontend Library',
    description:
      'Component-driven UI library powering reusable view architectures, custom hooks, and smooth interactive transitions.',
    experience:
      'Used to structure full-stack portfolio systems, filterable project showcases, markdown blog readers, and admin studios.',
    focusAreas: ['Custom Hooks', 'Context & Routing', 'Accessible UI'],
  },
  {
    name: 'Python',
    orbit: 'Inner Core',
    accent: '#FF5D22',
    category: 'Backend Language',
    description:
      'Clean, expressive backend language ideal for REST services, data processing pipelines, and rapid API prototyping.',
    experience:
      'Used for designing structured API endpoints, schema validation layers, and readable server-side business logic.',
    focusAreas: ['REST Services', 'Data Validation', 'Clean Scripting'],
  },
  {
    name: 'Java',
    orbit: 'Mid Orbit',
    accent: '#8B5CF6',
    category: 'Object-Oriented Backend',
    description:
      'Strongly typed object-oriented language suited for structured enterprise services, clear interfaces, and reliable backend logic.',
    experience:
      'Applied to object-oriented architecture, layered service separation, data structures, and maintainable backend workflows.',
    focusAreas: ['OOP Architecture', 'Type Safety', 'Service Layers'],
  },
  {
    name: 'HTML5',
    orbit: 'Mid Orbit',
    accent: '#FF5D22',
    category: 'Semantic Markup',
    description:
      'The foundation of accessible, SEO-ready web documents with proper landmark structure and meaningful semantics.',
    experience:
      'Used to ensure every interface supports screen readers, keyboard navigation, structured metadata, and search indexing.',
    focusAreas: ['Semantic Landmarks', 'A11y Attributes', 'SEO Structure'],
  },
  {
    name: 'CSS3',
    orbit: 'Mid Orbit',
    accent: '#00E5FF',
    category: 'Visual Layout & Motion',
    description:
      'Modern responsive styling with CSS Grid, Flexbox, custom properties, fluid typography, and hardware-accelerated transitions.',
    experience:
      'Used to craft adaptive desktop-to-mobile grids, dark editorial compositions, and reduced-motion compliant styling.',
    focusAreas: ['Grid & Flexbox', 'Responsive Systems', 'Fluid Type'],
  },
  {
    name: 'REST APIs',
    orbit: 'Mid Orbit',
    accent: '#C8FF29',
    category: 'System Integration',
    description:
      'Predictable HTTP resource contracts connecting frontend applications cleanly with backend logic and persistent databases.',
    experience:
      'Designed around clear status codes, uniform JSON error envelopes, input sanitization, and stateless client communication.',
    focusAreas: ['Resource Routing', 'JSON Contracts', 'Error Envelopes'],
  },
  {
    name: 'Laravel',
    orbit: 'Outer Ecosystem',
    accent: '#FF5D22',
    category: 'PHP Web Framework',
    description:
      'Expressive MVC framework fundamentals for routing, controllers, templating, and structured database migrations.',
    experience:
      'Practiced MVC separation, request validation, route organization, and foundational backend web workflows.',
    focusAreas: ['MVC Pattern', 'Routing & Controllers', 'Migrations'],
  },
  {
    name: 'Git & GitHub',
    orbit: 'Outer Ecosystem',
    accent: '#8B5CF6',
    category: 'Version Control',
    description:
      'Distributed version control and collaborative repository workflows for branching, code review, and clean commit history.',
    experience:
      'Daily workflow for feature branching, resolving merge conflicts, documenting repositories, and maintaining release hygiene.',
    focusAreas: ['Branch Workflows', 'Pull Requests', 'Clean History'],
  },
  {
    name: 'Databases',
    orbit: 'Outer Ecosystem',
    accent: '#00E5FF',
    category: 'Data Persistence',
    description:
      'Designing structured tables and document collections modeled around real query patterns, indexing, and security boundaries.',
    experience:
      'Experience modeling relational schemas and Firestore document collections with strict validation and access rules.',
    focusAreas: ['Schema Design', 'Query Indexing', 'Access Rules'],
  },
  {
    name: 'VS Code',
    orbit: 'Outer Ecosystem',
    accent: '#C8FF29',
    category: 'Engineering Environment',
    description:
      'Streamlined development workspace configured for TypeScript checking, linting, debugging, and fast multi-file navigation.',
    experience:
      'Configured for daily full-stack development across JavaScript, Python, Java, and modern web tooling.',
    focusAreas: ['Type Checking', 'Debugging', 'Workflow Speed'],
  },
];

export function resolveTechDetail(skillName: string): TechNodeInfo {
  const normalized = skillName.toLowerCase();
  const matched = TECH_UNIVERSE_NODES.find(
    (node) =>
      node.name.toLowerCase() === normalized ||
      normalized.includes(node.name.toLowerCase()) ||
      node.name.toLowerCase().includes(normalized)
  );
  if (matched) return matched;
  return {
    name: skillName,
    orbit: 'Outer Ecosystem',
    accent: '#00E5FF',
    category: 'Technical Capability',
    description: `${skillName} is part of Gideon Katwa's active full-stack engineering toolkit.`,
    experience: `Applied alongside modern frontend and backend workflows to build practical, maintainable web software.`,
    focusAreas: ['Production Craft', 'Clean Architecture'],
  };
}
