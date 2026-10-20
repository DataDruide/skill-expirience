import { describe, expect, it } from "vitest";
import { erebosInquiry, erebosProject, withErebosProject } from "./erebos-project";

describe("Erebos portfolio integration", () => {
  it("keeps Erebos available alongside hosted projects", () => {
    expect(withErebosProject([{ id: "other", title: "Other" }]).map(p => p.id)).toEqual(["other", "erebos"]);
  });
  it("does not duplicate an existing Erebos entry", () => {
    const hosted = [{ id: "hosted-id", title: erebosProject.title }];
    expect(withErebosProject(hosted)).toEqual(hosted);
  });
  it("preserves inquiry context without sending a non-UUID project reference", () => {
    expect(erebosInquiry("erebos", "Ich möchte das Projekt besprechen.")).toEqual({
      project_id: null,
      message: "Projekt-Interesse: Erebos Network & Browser\n\nIch möchte das Projekt besprechen.",
    });
  });
  it("leaves existing project inquiry references unchanged", () => {
    const id = "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";
    expect(erebosInquiry(id, "Meine Anfrage")).toEqual({ project_id: id, message: "Meine Anfrage" });
  });
});