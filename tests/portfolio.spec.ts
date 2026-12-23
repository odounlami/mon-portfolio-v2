import { expect, test } from "@playwright/test";

for (const width of [320, 375, 768, 1024, 1440, 1920, 2560]) {
  test(`responsive at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await expect(page.locator("h1")).toContainText("Odounlami.");
    await expect(page.getByRole("heading", { name: "Master 1", exact: true })).toHaveCount(0);
    await expect(page.getByRole("link", { name: "Télécharger mon CV" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Mes projets" })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await page.locator("img").evaluateAll(images => {
      images.forEach(img => { (img as HTMLImageElement).loading = "eager"; });
    });
    await expect.poll(() => page.locator("img").evaluateAll(images => images.filter(img => !(img as HTMLImageElement).complete || !(img as HTMLImageElement).naturalWidth).length)).toBe(0);
    if (width >= 1920) {
      expect(await page.locator(".hero-grid").evaluate(el => el.getBoundingClientRect().width)).toBeGreaterThanOrEqual(1500);
      expect(await page.locator("h1").evaluate(el => parseFloat(getComputedStyle(el).fontSize))).toBeGreaterThanOrEqual(80);
    }
    if (process.env.PORTFOLIO_SCREENSHOTS) await page.screenshot({path: `${process.env.PORTFOLIO_SCREENSHOTS}/portfolio-${width}.png`, fullPage: width === 375 || width === 1920});
  });
}
test("mobile navigation, project page and PDF", async ({ page, request }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await page.getByRole("button", { name: "Ouvrir le menu" }).click();
  await expect(page.getByRole("button", { name: "Fermer le menu" })).toHaveAttribute("aria-expanded","true");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Ouvrir le menu" })).toHaveAttribute("aria-expanded","false");
  await page.getByRole("link", { name: "Découvrir IPPON, mon quiz compétitif" }).click();
  await expect(page).toHaveURL(/\/projets\/7$/);
  await expect(page.locator("h1")).toContainText("IPPON");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
  const pdf = await request.get("/cv-oscar-odounlami.pdf");
  expect(pdf.ok()).toBeTruthy();
  expect(pdf.headers()["content-type"]).toContain("application/pdf");
  expect((await pdf.body()).subarray(0,4).toString()).toBe("%PDF");
  expect((await request.get("/projets/9999")).status()).toBe(404);
});
test("contact failure and retry (no real email)", async ({ page }) => {
  let attempts = 0;
  await page.route("https://api.emailjs.com/**", async route => {
    attempts++;
    await route.fulfill({status: attempts === 1 ? 500 : 200, body: attempts === 1 ? "test failure" : "OK", headers: {"access-control-allow-origin":"*", "content-type":"text/plain"}});
  });
  await page.goto("/");
  await page.getByLabel("Votre nom").fill("Test local");
  await page.getByLabel("Votre email").fill("test@example.com");
  await page.getByLabel("Votre message").fill("Test de l’interface, aucun envoi réel.");
  await page.getByRole("button",{name:"Envoyer le message"}).click();
  await expect(page.getByRole("status")).toContainText("L’envoi n’a pas abouti");
  await expect(page.getByLabel("Votre message")).not.toBeEmpty();
  await page.getByRole("button",{name:"Envoyer le message"}).click();
  await expect(page.getByRole("status")).toContainText("Merci");
  await expect(page.getByLabel("Votre message")).toBeEmpty();
  expect(attempts).toBe(2);
});
test("reduced motion respects preference", async ({ page }) => {
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto("/");
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe("auto");
  expect(await page.evaluate(() => document.getAnimations().filter(animation => animation.playState === "running").length)).toBe(0);
});
