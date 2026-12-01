import { describe, expect, it } from "vitest";
import { contactSchema, projectSchema } from "../../src/lib/validation";
import { safeLink } from "../../src/lib/utils";
const person = {
  fullName: "Demo Visitor",
  email: "demo@example.test",
  subject: "Project question",
  description: "A sample message for an automated test.",
  privacy: true,
};

describe("forms", () => {
  it("requires a valid email, meaningful message and privacy acknowledgment", () => {
    expect(contactSchema.safeParse(person).success).toBe(true);
    for (const patch of [
      { email: "wrong" },
      { description: "a" },
      { privacy: false },
    ])
      expect(contactSchema.safeParse({ ...person, ...patch }).success).toBe(
        false,
      );
  });
  it("rejects unlisted services, duplicate selections, invalid budget and unsafe URLs", () => {
    const project = {
      ...person,
      services: ["Other"],
      budget: "Under €500",
      timeline: "Flexible",
      projectName: "Sample project",
      objectives: "Document the inquiry flow.",
    };
    expect(projectSchema.safeParse(project).success).toBe(true);
    for (const patch of [
      { services: ["Other", "Other"] },
      { services: ["Unknown"] },
      { budget: "Free" },
      { website: "javascript:alert(1)" },
    ])
      expect(projectSchema.safeParse({ ...project, ...patch }).success).toBe(
        false,
      );
  });
});
describe("safe links", () => {
  it("rejects executable, ambiguous and credential-bearing links", () => {
    for (const value of [
      "javascript:alert(1)",
      "//somewhere.example",
      "/\\somewhere.example",
      "https://user:secret@example.test",
    ])
      expect(safeLink(value)).toBeNull();
    expect(safeLink("/work/finora")).toBe("/work/finora");
    expect(safeLink("https://example.test/")).toBe("https://example.test/");
  });
});
