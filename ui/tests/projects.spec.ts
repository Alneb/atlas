import { test, expect } from "@playwright/test";

// The side panel's Projects: there once the vault has a project, a list one goes into and back out of.
const H = { "x-atlas": "1" };

test("Projects lists the vault's projects; one opens to its note and notes, and back", async ({ page, request }) => {
  await request.put("/api/file", { headers: H, data: { path: "projects-spec/Lattice.md", text: "---\ntype: Project\n---\n# Lattice\n" } });
  await request.put("/api/file", { headers: H, data: { path: "projects-spec/Bands.md", text: "---\nproject: \"[[Lattice]]\"\n---\n# Bands\n" } });
  await page.goto("/");
  await page.getByText("Finish the GW notes.").waitFor();
  await page.getByRole("button", { name: "Side panel (show / hide)" }).click(); // closed in a new vault
  await page.getByRole("tab", { name: "Projects" }).click();
  const list = page.getByTestId("projects");
  await list.getByRole("button", { name: /^Lattice/ }).click();
  await expect(list.getByRole("heading", { name: "Lattice" })).toBeVisible();
  await list.getByRole("button", { name: "Bands" }).click();
  await expect(page.locator(".cm-content:visible")).toContainText("Bands");
  await list.getByRole("button", { name: "All projects" }).click();
  await expect(list.getByRole("button", { name: /^Lattice/ })).toBeVisible();
});
