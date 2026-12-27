import { test, expect } from "@playwright/test";

// Settings → Sign-ins (components/settings/SigninsPanel.svelte, core service_signin.rs): each
// kept sign-in with the plugins it is sent for, a sign-in started ahead of any plugin from a typed address, and the
// OpenID providers signed in (plugin_oauth.rs), one shared by the plugins that use it.
test("a kept sign-in says which plugins it is sent for; one can be started from an address", async ({ page }) => {
  await page.route("**/api/signin/doors", (route) => route.fulfill({ json: [
    { host: "links.example.org", at: 1761354000, cookies: 2, renewed: 1761400000, ended: false, plugins: ["linkwarden", "jellyfin"] },
    { host: "old.example.net", at: 1761354000, cookies: 1, ended: true, plugins: [] },
  ] }));
  await page.route("**/api/signin/tokens", (route) => route.fulfill({ json: [
    { key: "oidc.0123456789abcdef", issuer: "https://auth.example.org", expires: 1761357600, renews: true, renewed: 1761354000, plugins: ["immich", "paperless"] },
  ] }));
  await page.addInitScript(() => { (window as unknown as { opened: string[] }).opened = []; window.open = ((u: string) => { (window as unknown as { opened: string[] }).opened.push(u); return null; }) as typeof window.open; });
  // another kind of gate than Authelia: its own page is shown
  await page.route("**/api/signin/gate", (route) => route.fulfill({ json: null }));
  await page.goto("/");
  await page.getByText("Finish the GW notes.").waitFor();
  await page.keyboard.press("F1");
  await page.keyboard.type("Settings");
  await page.getByTestId("palette").getByText("Settings", { exact: true }).first().click();
  await page.getByRole("navigation", { name: "Settings pages" }).getByRole("button", { name: "Sign-ins", exact: true }).click();
  const panel = page.getByTestId("signins-panel");
  const gate = panel.getByRole("list", { name: "Gate sessions" }).locator("li");
  await expect(gate.nth(0)).toContainText("Used by linkwarden, jellyfin");
  await expect(gate.nth(1)).toContainText("ended");
  await expect(gate.nth(1)).toContainText("No plugin names this host yet");
  const provider = panel.locator("li", { hasText: "auth.example.org" });
  await expect(provider).toContainText("Renews itself");
  await expect(provider).toContainText("Used by immich, paperless");
  // the typed address is folded under the services (each of which has its own "Sign in")
  const other = panel.locator("details", { hasText: "Sign in at another address" });
  await other.getByText("Sign in at another address").click();
  await other.getByLabel("Sign in at a service's address").fill("media.example.org");
  await other.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect.poll(() => page.evaluate(() => (window as unknown as { opened: string[] }).opened)).toEqual([expect.stringContaining("/signin/door?url=https%3A%2F%2Fmedia.example.org")]);
});

// An Authelia in front of a service is answered in Atlas's own dialog (GateLogin.svelte), step by step through the core.
test("an Authelia is signed in at without its web page: password, then the key or a code", async ({ page }) => {
  const steps: Record<string, unknown>[] = [];
  await page.route("**/api/signin/doors", (route) => route.fulfill({ json: [] }));
  await page.route("**/api/signin/tokens", (route) => route.fulfill({ json: [] }));
  await page.route("**/api/signin/gate", (route) => route.fulfill({ json: { id: "abc", host: "auth.example.org" } }));
  await page.route("**/api/signin/gate/abc", async (route) => {
    const r = route.request();
    if (r.method() !== "POST") return route.fulfill({ json: "touch" });
    const s = r.postDataJSON() as Record<string, unknown>;
    steps.push(s);
    if (s.step === "password" && s.password !== "right") return route.fulfill({ json: { kind: "wrong", why: "refused", seconds: null } });
    if (s.step === "password") return route.fulfill({ json: { kind: "more", key: true, code: true, password: false, prefers_key: true } });
    if (s.step === "key") return; // waits for a touch that never comes
    return route.fulfill({ json: { kind: "open" } });
  });
  await page.goto("/");
  await page.getByText("Finish the GW notes.").waitFor();
  await page.keyboard.press("F1");
  await page.keyboard.type("Settings");
  await page.getByTestId("palette").getByText("Settings", { exact: true }).first().click();
  await page.getByRole("navigation", { name: "Settings pages" }).getByRole("button", { name: "Sign-ins", exact: true }).click();
  const other = page.getByTestId("signins-panel").locator("details", { hasText: "Sign in at another address" });
  await other.getByText("Sign in at another address").click();
  await other.getByLabel("Sign in at a service's address").fill("media.example.org");
  await other.getByRole("button", { name: "Sign in", exact: true }).click();
  const box = page.getByTestId("gate-login");
  await expect(box).toContainText("auth.example.org");
  await box.getByLabel("User name").fill("alice");
  await box.getByLabel("Password").fill("bad");
  await box.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect(box.getByRole("alert")).toHaveText("Wrong name or password.");
  await box.getByLabel("Password").fill("right");
  await box.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect(box.getByRole("button", { name: "Touch your key" })).toBeVisible();
  await box.getByRole("button", { name: "Use a code" }).click();
  await box.getByLabel("One-time code").fill("123456");
  await box.getByRole("button", { name: "Continue" }).click();
  await expect(box).toHaveCount(0);
  expect(steps.map((s) => s.step)).toEqual(["password", "password", "key", "code"]);
});
