(() => {
  "use strict";
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const escapeHTML = value => String(value).replace(/[&<>'"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[c]));
  const instagram = "https://www.instagram.com/henhouse_hotsauce/";
  const emailLink = subject => `mailto:hotkeyllc@outlook.com?subject=${encodeURIComponent(subject)}`;

  $("#product-grid").innerHTML = products.map(product => `<article class="product-card"><span class="product-badge">${escapeHTML(product.badge)}</span><div class="product-image"><img src="${escapeHTML(product.image)}" width="1200" height="1500" loading="lazy" decoding="async" alt="${escapeHTML(product.alt)}"></div><div class="product-body"><h3>${escapeHTML(product.name)}</h3><p class="product-subtitle"><strong>${escapeHTML(product.subtitle)}</strong></p><p>${escapeHTML(product.description)}</p><div class="product-meta"><span class="heat"><span class="heat-dots" aria-hidden="true">${[1,2,3,4,5].map(n => `<i class="heat-dot ${n <= product.heatLevel ? "on" : ""}"></i>`).join("")}</span><span>Mild heat</span></span><span>${escapeHTML(product.size)} · ${escapeHTML(product.price)}</span></div><a class="button product-action" href="${emailLink(`Hen House order: ${product.name}`)}">Email to order ${escapeHTML(product.name)}</a><a class="product-instagram" href="${instagram}">Message us on Instagram</a></div></article>`).join("");

  const recipes = [
    {
      title: "Chicken & Onion Tamales", pairing: "Jalapeño Lime", time: "About 3 hours, including soaking", yield: "About 12 tamales",
      intro: "Chicken, onions, and tender masa made with beef tallow. Finish with Jalapeño Lime.",
      file: "jalapeno-lime-tamales.jpg", width: 2048, height: 1536,
      alt: "Tamale with green sauce beside rice, beans, and salad, with a Jalapeño Lime bottle behind the plate.",
      ingredients: ["12 large dried corn husks, plus a few extra", "1¾ cups masa harina for tamales and ¾ cup hot water", "½ cup plus 2 tablespoons soft beef tallow, plus 1 tablespoon for the onion", "1 teaspoon each baking powder and salt", "1–1½ cups chicken broth, plus a splash for the filling if needed", "2 cups cooked, shredded chicken", "1 small onion, finely chopped; ½ cup salsa verde", "Hen House Jalapeño Lime, to serve"],
      steps: [
        "Submerge husks in hot water until flexible, about 2 hours. Mix masa harina with the hot water and let it hydrate.",
        "Soften onion in 1 tablespoon tallow over medium heat, 5–7 minutes. Stir in chicken and salsa; add a little broth if dry.",
        "Beat remaining tallow, salt, and baking powder until fluffy. Beat in hydrated masa, then broth gradually, until light and easily spreadable.",
        "Drain husks. Spread about ¼ cup masa on each wide end, leaving the edges clear. Add a spoonful of filling. Fold sides around it, then fold the narrow end underneath.",
        "Stand tamales open-end up above simmering water in a covered steamer. Steam 60–90 minutes; replenish water as needed. They're ready when masa releases cleanly from a husk. Rest 10–15 minutes.",
        "Unwrap and finish with Jalapeño Lime hot sauce. Serve with your favorite sides."
      ],
      note: "Adapted serving idea: beef tallow replaces pork lard, with chicken-and-onion filling. Corn husks are wrappers and are not eaten.",
      sources: [["Masa method: Rick Bayless", "https://www.rickbayless.com/recipe/green-chile-chicken-tamales-2/"], ["Wrapping and steaming: Masienda", "https://masienda.com/blogs/learn/tamales-de-lengua"]]
    },
    {
      title: "Fresno Fire Wings", pairing: "Fresno Fire", time: "Follow your wings' heating directions", yield: "As many as you're hungry for",
      intro: "Your favorite wings, heated up and finished with Fresno Fire. That's the recipe.",
      file: "fresno-fire-wings.jpg", width: 4000, height: 1848,
      alt: "Saucy wings with carrot sticks, broccoli, dip, and a Fresno Fire bottle behind the plate.",
      ingredients: ["Your favorite fully cooked wings", "Hen House Fresno Fire, to taste", "Your favorite dip and vegetables, optional"],
      steps: ["Heat your favorite fully cooked wings according to the package directions. When reheating leftovers, heat them through to 165°F.", "Toss the hot wings in Fresno Fire, or serve it on the side and dip each wing as you go. Add your favorite dip and vegetables if you like."],
      note: "Start with fully cooked wings. Raw wings need to be cooked through to 165°F before adding the sauce.",
      sources: [["Cooking temperatures: FoodSafety.gov", "https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures"]]
    },
    {
      title: "Sunny-Side-Up Hot Sauce Eggs", pairing: "Fresno Fire or Jalapeño Lime", time: "About 5–10 minutes", yield: "1 serving",
      intro: "Tender whites, a golden yolk, and one very important final step: hot sauce.",
      file: "hot-sauce-eggs.jpg", width: 4000, height: 1848,
      alt: "Eggs drizzled with hot sauce beside rice and broccoli, with both Hen House sauces behind the plate.",
      ingredients: ["2 large eggs (pasteurized if leaving the yolks soft)", "1 tablespoon butter", "Salt and pepper, to taste", "Hen House Fresno Fire or Jalapeño Lime"],
      steps: [
        "Warm a nonstick skillet over medium-low heat. Melt the butter without letting it brown.",
        "Crack each egg into a small bowl, then slide it gently into the pan so the yolks stay whole.",
        "Lower the heat. Cook gently, without flipping, until the whites are fully set, about 3–5 minutes. Spoon a little melted butter over any unset white; cook longer if needed.",
        "Season with salt and pepper, then slide onto a plate. For fully cooked eggs, continue cooking until both whites and yolks are firm.",
        "Cover the eggs in your favorite Hen House hot sauce."
      ],
      note: "For soft yolks, use pasteurized shell eggs. FDA recommends cooking regular eggs until both whites and yolks are firm.",
      sources: [["Technique: Land O'Lakes", "https://www.landolakes.com/recipe/9485/sunny-side-up-eggs/"], ["Egg safety: FDA", "https://www.fda.gov/food/buy-store-serve-safe-food/what-you-need-know-about-egg-safety"]]
    }
  ];
  $("#recipe-grid").innerHTML = recipes.map((r,i) => `<article class="recipe-card"><div class="recipe-image"><img src="assets/images/recipes/${escapeHTML(r.file)}" width="${r.width}" height="${r.height}" loading="lazy" decoding="async" alt="${escapeHTML(r.alt)}"></div><div class="recipe-body"><p class="eyebrow">Pairs with ${escapeHTML(r.pairing)}</p><h3>${escapeHTML(r.title)}</h3><p>${escapeHTML(r.intro)}</p><button class="button" type="button" data-recipe="${i}" aria-label="View Recipe: ${escapeHTML(r.title)}">View Recipe</button></div></article>`).join("");

  const faqs = [
    ["How do I order?", "Message @HenHouse_HotSauce on Instagram or email hotkeyllc@outlook.com. Tell us which sauces you want, how many bottles, and your Wisconsin pickup or delivery area. We'll confirm availability and arrangements with you."],
    ["How much are the sauces, and how hot are they?", "Fresno Fire and Jalapeño Lime are both mild. Each comes in a 5 oz bottle for $10. Our two-for-$16 special is for craft fairs and other in-person purchases only."],
    ["Do you ship?", "No shipping at this time. We currently sell only within Wisconsin, with pickup and local delivery by arrangement."],
    ["Where can I pick up or get local delivery?", "Home pickup can be arranged directly with us. Emily is in Mayville most days, and Kody is in West Bend most days. Nearby delivery may be available—message us with your location so we can arrange a time and confirm what works."],
    ["Can I buy a case or stock Hen House in my shop?", "Absolutely. Contact us for case pricing and availability. We'd love to work out a wholesale deal with local Wisconsin shops."],
    ["Do you have gift sets?", "Not yet, but they're coming soon. Follow our Instagram for updates; no release date or pricing has been announced."],
    ["What ingredients are used, and how should I store my sauce?", "Please follow the instructions on your bottle. Contact us for the current ingredient list, allergen information, and storage or refrigeration details for the sauce you're ordering."],
    ["How many of your peppers are homegrown?", "About 5–10% of the peppers in our hot sauce are grown in our own Wisconsin yard. Our dream is to have enough land to grow them all here someday."]
  ];
  $("#faq-list").innerHTML = faqs.map((f,i) => `<div class="accordion-item"><h3><button class="accordion-button" type="button" aria-expanded="false" aria-controls="faq-panel-${i}" id="faq-button-${i}">${escapeHTML(f[0])}</button></h3><div class="accordion-panel" id="faq-panel-${i}" role="region" aria-labelledby="faq-button-${i}" hidden><p>${escapeHTML(f[1])}</p></div></div>`).join("");

  const menuButton = $(".menu-toggle"), nav = $("#site-nav");
  const closeMenu = () => { menuButton.setAttribute("aria-expanded","false"); nav.classList.remove("open"); document.body.classList.remove("menu-open"); };
  menuButton.addEventListener("click", () => { const open = menuButton.getAttribute("aria-expanded") === "true"; menuButton.setAttribute("aria-expanded",String(!open)); nav.classList.toggle("open",!open); document.body.classList.toggle("menu-open",!open); });
  nav.addEventListener("click", e => { if (e.target.closest("a")) closeMenu(); });
  $("#faq-list").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; const open = b.getAttribute("aria-expanded") === "true"; b.setAttribute("aria-expanded",String(!open)); $("#"+b.getAttribute("aria-controls")).hidden = open; });

  const recipeDialog = $("#recipe-dialog"), recipeContent = $("#recipe-dialog-content");
  $("#recipe-grid").addEventListener("click", e => {
    const button = e.target.closest("[data-recipe]");
    if (!button) return;
    const r = recipes[Number(button.dataset.recipe)];
    recipeContent.innerHTML = `<p class="eyebrow">At the Hen House table</p><h2 id="recipe-dialog-title" tabindex="-1">${escapeHTML(r.title)}</h2><p><strong>Pairs with:</strong> ${escapeHTML(r.pairing)}</p><p>${escapeHTML(r.yield)} · ${escapeHTML(r.time)}</p><h3>Ingredients</h3><ul>${r.ingredients.map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ul><h3>Method</h3><ol class="recipe-steps">${r.steps.map(step => `<li>${escapeHTML(step)}</li>`).join("")}</ol><p class="recipe-note">${escapeHTML(r.note)}</p><p class="recipe-sources">Recipe references: ${r.sources.map(([label,url]) => `<a href="${escapeHTML(url)}">${escapeHTML(label)}</a>`).join(" · ")}</p>`;
    recipeDialog.showModal();
    $("#recipe-dialog-title").focus();
  });
  $(".modal-close").addEventListener("click", () => recipeDialog.close());
  recipeDialog.addEventListener("click", e => { const rect = recipeDialog.getBoundingClientRect(); if (e.target === recipeDialog && (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom)) recipeDialog.close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
  $("#current-year").textContent = new Date().getFullYear();
})();
