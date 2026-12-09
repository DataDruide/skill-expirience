export type ProjectCategory = "all" | "commercial" | "impact";

export interface DiscoverableProject {
  title?: string | null;
  subtitle?: string | null;
  description?: string | null;
  tech_stack?: string[] | null;
  accent_color?: string | null;
}

export function filterProjects<T extends DiscoverableProject>(projects: T[], query: string, category: ProjectCategory): T[] {
  const terms = query.trim().toLocaleLowerCase("de").split(/\s+/).filter(Boolean);
  return projects.filter(project => {
    const matchesCategory = category === "all" || (category === "commercial" ? project.accent_color === "yellow" : project.accent_color !== "yellow");
    const searchable = [project.title, project.subtitle, project.description, ...(project.tech_stack ?? [])].filter(Boolean).join(" ").toLocaleLowerCase("de");
    return matchesCategory && terms.every(term => searchable.includes(term));
  });
}