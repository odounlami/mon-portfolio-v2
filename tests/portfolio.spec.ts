import { expect, test } from "@playwright/test";

for (const width of [320, 375, 768, 1024, 1440, 1920, 2560]) {
  test(`responsive at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await expect(page.locator("#hero-title")).toContainText("ODOUNLAMI OSCAR");
    await expect(page.getByTestId("hero-stars").locator("svg").first()).toBeVisible();
    await expect(page.getByTestId("timeline-item")).toHaveCount(6);
    await expect(page.getByRole("heading", {name:"Mon Parcours"})).toBeVisible();
    await expect(page.getByRole("heading", {name:"Mes Compétences"})).toBeVisible();
    await expect(page.getByRole("heading", { name: "Master 1", exact: true })).toHaveCount(0);
    await expect(page.getByRole("link", { name: "Télécharger mon CV" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Mes projets" })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await page.locator("img").evaluateAll(images => {
      images.forEach(img => { (img as HTMLImageElement).loading = "eager"; });
    });
    await expect.poll(() => page.locator("img").evaluateAll(images => images.filter(img => !(img as HTMLImageElement).complete || !(img as HTMLImageElement).naturalWidth).length)).toBe(0);
    if (width >= 1920) {
      expect(await page.locator("#projets > section > div").last().evaluate(el => el.getBoundingClientRect().width)).toBeGreaterThanOrEqual(1500);
      expect(await page.locator(".hero-name").evaluate(el => parseFloat(getComputedStyle(el).fontSize))).toBeGreaterThanOrEqual(80);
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
  await page.getByRole("link", { name: "Voir les détails de IPPON (Anime Duel)", exact:true }).filter({visible:true}).click();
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
  await expect(page.getByRole("status")).toContainText("Une erreur est survenue");
  await expect(page.getByLabel("Votre message")).not.toBeEmpty();
  await page.getByRole("button",{name:"Envoyer le message"}).click();
  await expect(page.getByRole("status")).toContainText("Message envoyé avec succès");
  await expect(page.getByLabel("Votre message")).toBeEmpty();
  expect(attempts).toBe(2);
});
test("reduced motion respects preference", async ({ page }) => {
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto("/");
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe("auto");
  expect(await page.evaluate(() => document.getAnimations().filter(animation => animation.playState === "running").length)).toBe(0);
});

test("original design: equal project cards, alternating timeline and manual skills navigation", async ({page}) => {
  await page.setViewportSize({width:1920,height:1080});
  await page.goto("/");
  // Original order and central heading.
  const order=await page.locator("#main-content > div > section").evaluateAll(nodes=>nodes.map(n=>n.id));
  expect(order).toEqual(["intro","parcours","competences","projets","contact"]);
  const hero=await page.locator(".original-hero-copy").evaluate(el=>({width:el.getBoundingClientRect().width,textAlign:getComputedStyle(el).textAlign}));
  expect(hero.textAlign).toBe("center");
  const projects=await page.locator("#projets article").evaluateAll(nodes=>nodes.map(n=>Math.round(n.getBoundingClientRect().width)));
  expect(new Set(projects).size).toBe(1);
  const items=page.getByTestId("timeline-item");
  const first=await items.nth(0).locator(".md\\:grid h3").evaluate(el=>el.getBoundingClientRect().left);
  const second=await items.nth(1).locator(".md\\:grid h3").evaluate(el=>el.getBoundingClientRect().left);
  expect(second).toBeGreaterThan(first);
  await page.getByRole("button",{name:"Compétences suivantes"}).click();
  await expect(page.getByRole("heading",{name:"Back-end",exact:true})).toBeVisible();
  await page.getByRole("button",{name:"Compétences précédentes"}).click();
  await expect(page.getByRole("heading",{name:"Front-end",exact:true})).toBeVisible();
});

test("project list expands by six without duplication", async ({page}) => {
  await page.goto("/");
  const cards = page.locator("#project-grid article");
  await expect(cards).toHaveCount(6);
  const button = page.getByRole("button", { name: "Voir plus", exact:true });
  await button.click();
  await expect(cards).toHaveCount(7);
  await expect(button).toHaveCount(0);
  const titles = await cards.locator("h3").allTextContents();
  expect(new Set(titles).size).toBe(7);
});

test("pagination supports a catalogue of more than twelve projects", async () => {
  const {PROJECT_PAGE_SIZE, nextProjectLimit} = await import("../src/libs/project-pagination");
  const total = 20;
  const limits = [PROJECT_PAGE_SIZE];
  while (limits[limits.length-1] < total) limits.push(nextProjectLimit(limits[limits.length-1],total));
  expect(limits).toEqual([6,12,18,20]);
});

for (const width of [320,375,768,1920]) {
  test(`skills navigation stays fixed at ${width}px`, async ({page}) => {
    await page.setViewportSize({width,height:900});
    await page.goto("/");
    const next = page.getByRole("button",{name:"Compétences suivantes"});
    const previous = page.getByRole("button",{name:"Compétences précédentes"});
    await next.scrollIntoViewIfNeeded();
    const positions = () => page.evaluate(() => Array.from(document.querySelectorAll('[aria-label="Compétences suivantes"],[aria-label="Compétences précédentes"],[data-testid="skills-indicators"]')).map(el => {
      const r=el.getBoundingClientRect();
      return [Math.round(r.left),Math.round(r.top+window.scrollY)];
    }));
    const initial=await positions();
    await page.getByRole("button",{name:"Afficher 2 compétences supplémentaires"}).click();
    // Explicit expansion can move the indicators down, but never the arrows.
    await expect.poll(async ()=>(await positions()).slice(0,2)).toEqual(initial.slice(0,2));
    await page.getByRole("button",{name:"Afficher moins de compétences"}).click();
    await expect.poll(positions).toEqual(initial);
    for (const category of ["Back-end","Langages","Mobile","Outils & Design","Front-end"]) {
      await next.click();
      await expect(page.getByRole("heading",{name:category,exact:true})).toBeVisible();
      await expect.poll(positions).toEqual(initial);
      if (width===1920 && process.env.PORTFOLIO_SCREENSHOTS && ["Back-end","Langages"].includes(category)) {
        await expect.poll(()=>page.locator('[data-skill-slide][aria-hidden="false"]').evaluate(el=>Number(getComputedStyle(el).opacity))).toBe(1);
        await page.evaluate(()=>window.scrollTo({top:document.querySelector("#competences")!.getBoundingClientRect().top+window.scrollY-80,behavior:"instant"}));
        await page.screenshot({path:`${process.env.PORTFOLIO_SCREENSHOTS}/skills-${category}.png`});
      }
    }
    await previous.click();
    await expect(page.getByRole("heading",{name:"Outils & Design",exact:true})).toBeVisible();
    await expect.poll(positions).toEqual(initial);
    await expect(page.locator("#parcours").getByText(/depuis janvier 2026/).filter({visible:true})).toBeVisible();
  });
}

test("GSAP constellation appears after idle and magnetic buttons return to origin", async ({page}) => {
  await page.setViewportSize({width:1440,height:900});
  await page.goto("/");
  const lines=page.getByTestId("hero-connections");
  const opacity=()=>lines.evaluate(el=>Number(getComputedStyle(el).opacity));
  await expect(lines.locator("line")).toHaveCount(14);
  await expect.poll(opacity,{timeout:7000}).toBeGreaterThan(.85);
  if (process.env.PORTFOLIO_SCREENSHOTS) await page.screenshot({path:`${process.env.PORTFOLIO_SCREENSHOTS}/motion-idle.png`});
  const cta=page.getByRole("link",{name:"Me contacter",exact:true});
  const box=await cta.boundingBox();
  if (!box) throw new Error("Missing hero CTA");
  await page.mouse.move(box.x+box.width-8,box.y+box.height/2);
  const translation=()=>cta.evaluate(el=>Math.abs(new DOMMatrix(getComputedStyle(el).transform==="none"?"matrix(1,0,0,1,0,0)":getComputedStyle(el).transform).m41));
  await expect.poll(translation).toBeGreaterThan(1);
  await expect.poll(opacity).toBeLessThan(.1);
  await page.mouse.move(20,160);
  await expect.poll(translation).toBeLessThan(.5);
  await expect.poll(opacity,{timeout:7000}).toBeGreaterThan(.85);
  await page.getByRole("button",{name:"ODOUNLAMI OSCAR"}).click();
  await expect(page.locator(".hero-burst")).toHaveCount(10);
  await expect(page.locator(".hero-burst")).toHaveCount(0);
});
