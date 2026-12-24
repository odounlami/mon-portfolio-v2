import { expect, test } from "@playwright/test";

for (const width of [320, 375, 640, 768, 1024, 1440, 1920, 2560]) {
  test(`responsive at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await expect(page.locator("#hero-title")).toContainText("ODOUNLAMI OSCAR");
    await expect(page.getByTestId("hero-stars")).toBeAttached();
    await expect(page.getByTestId("timeline-item")).toHaveCount(6);
    if (width < 1024) await expect(page.getByTestId("timeline-item").first().locator(".lg\\:hidden")).toBeVisible();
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
  await expect(items.nth(0)).toContainText("KPS Groupe");
  await expect(items.nth(1)).toContainText("DeafSync");
  await expect(items.nth(2)).toContainText("Designer UI-UX freelance");
  await expect(items.nth(2)).toContainText("Actuel");
  await expect(items.last()).toContainText("Licence en Architecture Logicielle");
  const first=await items.nth(0).locator(".lg\\:grid h3").evaluate(el=>el.getBoundingClientRect().left);
  const second=await items.nth(1).locator(".lg\\:grid h3").evaluate(el=>el.getBoundingClientRect().left);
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

for (const width of [320,375,640,768,1024,1920]) {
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
      const panel = page.locator('[data-skill-slide][aria-hidden="false"]');
      expect(await panel.count()).toBe(1);
      expect(await panel.evaluate(el=>getComputedStyle(el).opacity)).toBe("1");
      expect(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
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
  await expect.poll(opacity,{timeout:7000}).toBeGreaterThan(.85);
  expect(await lines.locator("line").count()).toBeGreaterThan(0);
  const initialPositions = await page.locator(".hero-star").evaluateAll(nodes => nodes.map(node => node.getAttribute("style")));
  const initialStarCount=initialPositions.length;
  expect(initialStarCount).toBeGreaterThanOrEqual(3);
  expect(await lines.locator("line").count()).toBeLessThan(initialStarCount);
  const overlaps = () => page.evaluate(() => {
    const protectedRects=Array.from(document.querySelectorAll("[data-star-safe]")).map(el=>el.getBoundingClientRect());
    return Array.from(document.querySelectorAll(".hero-star")).some(star=>{const r=star.getBoundingClientRect();return protectedRects.some(t=>r.left<t.right && r.right>t.left && r.top<t.bottom && r.bottom>t.top);});
  });
  expect(await overlaps()).toBe(false);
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
  expect(await page.locator(".hero-star").evaluateAll(nodes => nodes.map(node => node.getAttribute("style")))).not.toEqual(initialPositions);
  expect(await overlaps()).toBe(false);
  await page.getByRole("button",{name:"ODOUNLAMI OSCAR"}).click();
  await expect(page.locator(".hero-burst")).toHaveCount(10);
  await expect(page.locator(".hero-burst")).toHaveCount(0);
});


test("constellation geometry excludes text and supports isolated stars", async () => {
  const {generateConstellation, segmentIntersectsRect, CONNECTION_DISTANCE, starFallDistance} = await import("../src/libs/hero-constellation");
  for (const [width,height,rect] of [
    [320,900,{left:12,top:160,right:308,bottom:730}],
    [1440,900,{left:310,top:135,right:1130,bottom:775}],
    [2048,750,{left:650,top:100,right:1398,bottom:620}],
    [2560,1080,{left:770,top:190,right:1790,bottom:890}],
  ] as const) {
    for (let seed=1;seed<=100;seed++) {
      let state=seed;
      const random=()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296;};
      const {stars,links}=generateConstellation(width,height,rect,random);
      expect(stars.length).toBeGreaterThan(0);
      const linked=new Set<number>();
      for (const [a,b] of links) {
        linked.add(a); linked.add(b);
        expect(Math.hypot(stars[a].x-stars[b].x,stars[a].y-stars[b].y)).toBeLessThan(CONNECTION_DISTANCE);
        expect(segmentIntersectsRect(stars[a],stars[b],rect)).toBe(false);
      }
      if (width>=1440) expect(links.length).toBeGreaterThan(0);
      if (width>=2048) expect(stars.length).toBeGreaterThanOrEqual(22);
      expect(linked.size).toBeLessThan(stars.length);
      for (const star of stars) {
        const r=star.size*Math.SQRT1_2;
        expect(star.x+r < rect.left || star.x-r > rect.right || star.y+r+starFallDistance(width) < rect.top || star.y-r > rect.bottom).toBe(true);
      }
    }
  }
});

test("skill slide never translates or moves its buttons, even on rapid navigation", async ({page}) => {
  await page.goto("/");
  const next=page.getByRole("button",{name:"Compétences suivantes"});
  await next.scrollIntoViewIfNeeded();
  const dots=()=>page.getByTestId("skills-indicators").locator("button").evaluateAll(nodes=>nodes.map(node=>Math.round(node.getBoundingClientRect().left)));
  const before=await dots();
  for(let i=0;i<3;i++) {
    await next.click();
    expect(await page.locator('[data-skill-slide][aria-hidden="false"]').evaluate(el=>({transform:getComputedStyle(el).transform,opacity:getComputedStyle(el).opacity}))).toEqual({transform:"none",opacity:"1"});
    expect(await dots()).toEqual(before);
    expect(await next.evaluate(el=>el.matches(":focus-visible"))).toBe(false);
  }
  await expect(page.getByRole("heading",{name:"Mobile",exact:true})).toBeVisible();
  await next.press("Tab");
  expect(await page.evaluate(()=>document.activeElement?.matches(":focus-visible"))).toBe(true);
});

for (const width of [375,1920]) {
  test(`project cover fills its background at ${width}px`, async ({page}) => {
    await page.setViewportSize({width,height:900});
    await page.goto("/projets/7");
    const cover=page.locator("[data-project-cover]");
    await expect(cover).toBeVisible();
    await expect.poll(()=>cover.evaluate(el=>(el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    expect(await cover.evaluate(el=>getComputedStyle(el).objectFit)).toBe("cover");
    expect(await cover.evaluate(el=>Math.abs(el.getBoundingClientRect().width-el.parentElement!.getBoundingClientRect().width))).toBeLessThan(1);
    const gallery=page.getByTestId("project-gallery").locator("img");
    await expect(gallery).toHaveCount(2);
    for (const image of await gallery.all()) {
      await image.scrollIntoViewIfNeeded();
      await expect.poll(()=>image.evaluate(el=>(el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
      const sizes=await image.evaluate(el=>{
        const img=el as HTMLImageElement, r=img.getBoundingClientRect(), p=img.parentElement!.getBoundingClientRect();
        return {scaleError:Math.abs(r.width/r.height-img.naturalWidth/img.naturalHeight),widthGap:Math.abs(r.width-p.width+2),heightGap:Math.abs(r.height-p.height+2),fit:getComputedStyle(img).objectFit};
      });
      expect(sizes.scaleError).toBeLessThan(.015);
      expect(sizes.widthGap).toBeLessThan(2);
      expect(sizes.heightGap).toBeLessThan(2);
      expect(sizes.fit).toBe("contain");
    }
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}

test("large constellation falls within the hero on downward scroll and resets on return", async ({page}) => {
  await page.setViewportSize({width:2048,height:900});
  await page.goto("/");
  const field=page.getByTestId("hero-stars");
  const opacity=()=>field.evaluate(el=>Number(getComputedStyle(el).opacity));
  const travel=()=>field.evaluate(el=>{const transform=getComputedStyle(el).transform;return transform==="none"?0:new DOMMatrix(transform).m42;});
  await expect.poll(opacity,{timeout:7000}).toBeGreaterThan(.85);
  expect(await field.locator(".hero-star").count()).toBeGreaterThanOrEqual(22);
  await page.evaluate(()=>window.scrollTo({top:240,behavior:"instant"}));
  await expect.poll(travel).toBeGreaterThan(20);
  await expect.poll(opacity).toBeLessThan(.1);
  await page.evaluate(()=>window.scrollTo({top:0,behavior:"instant"}));
  await expect.poll(opacity,{timeout:7000}).toBeGreaterThan(.85);
  expect(await travel()).toBeLessThan(1);
});

for (const id of [1,2,3]) {
  test(`project ${id} gallery has no unused frame space`, async ({page}) => {
    await page.setViewportSize({width:1366,height:900});
    await page.goto(`/projets/${id}`);
    const images=page.getByTestId("project-gallery").locator("img");
    expect(await images.count()).toBeGreaterThan(0);
    for(const image of await images.all()){
      await image.scrollIntoViewIfNeeded();
      await expect.poll(()=>image.evaluate(el=>(el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
      expect(await image.evaluate(el=>{
        const img=el as HTMLImageElement, r=img.getBoundingClientRect(), p=img.parentElement!.getBoundingClientRect();
        return Math.abs(r.width/r.height-img.naturalWidth/img.naturalHeight)<.015 &&
          Math.abs(r.width-p.width+2)<2 && Math.abs(r.height-p.height+2)<2;
      })).toBe(true);
    }
  });
}
