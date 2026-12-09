import { describe, expect, it } from "vitest";
import { filterProjects } from "./project-discovery";

const projects = [
  { title: "Punzenverzeichnis", accent_color: "yellow", tech_stack: ["React", "PostgreSQL"] },
  { title: "Erebos Network & Browser", accent_color: "green", tech_stack: ["Python", "Firefox"] },
];

describe("project discovery", () => {
  it("keeps every project in the unfiltered view", () => {
    expect(filterProjects(projects, "", "all")).toEqual(projects);
  });
  it("finds projects by technology with case-insensitive matching", () => {
    expect(filterProjects(projects, "  PYTHON  ", "all").map(p => p.title)).toEqual(["Erebos Network & Browser"]);
  });
  it("requires all search terms to match", () => {
    expect(filterProjects(projects, "Python React", "all")).toEqual([]);
  });
  it("limits Commercial to yellow projects", () => {
    expect(filterProjects(projects, "", "commercial").map(p => p.title)).toEqual(["Punzenverzeichnis"]);
  });
  it("limits Social Impact to non-commercial projects", () => {
    expect(filterProjects(projects, "", "impact").map(p => p.title)).toEqual(["Erebos Network & Browser"]);
  });
});