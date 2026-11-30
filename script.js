const dishes = [
  {
    name: "Karimeen Nirvana",
    category: "signatures",
    price: 710,
    veg: false,
    pick: false,
    description:
      "Kerala-style pearl spot fish pollichathu with a marinated masala, coconut milk, ginger, curry leaves, and green chilli.",
  },
  {
    name: "Seer Fish Nirvana",
    category: "signatures",
    price: 790,
    veg: false,
    pick: false,
    description:
      "Seer fish cooked in banana leaf with coconut milk, ginger, curry leaves, and green chilli.",
  },
  {
    name: "Injipuli Chicken Wings",
    category: "signatures",
    price: 370,
    veg: false,
    pick: false,
    description:
      "Chicken wings with Kerala-style inchi puli barbecue sauce and sesame.",
  },
  {
    name: "Ashtamudi Meen Curry",
    category: "seafood",
    price: 550,
    veg: false,
    pick: false,
    description: "Seer fish in coconut milk with cucumber and aromatic spices.",
  },
  {
    name: "Avoli Tawa Fry",
    category: "seafood",
    price: 530,
    veg: false,
    pick: false,
    description:
      "Black pomfret marinated in Kerala spices and cooked on the tawa.",
  },
  {
    name: "Ayakora Tawa Fry",
    category: "seafood",
    price: 550,
    veg: false,
    pick: false,
    description: "Seer fish marinated in Kerala spices and cooked on the tawa.",
  },
  {
    name: "Chemmeen Manga Curry",
    category: "seafood",
    price: 520,
    veg: false,
    pick: false,
    description: "Prawns cooked with sliced raw mango.",
  },
  {
    name: "Chemmeen Kurumulaku",
    category: "seafood",
    price: 420,
    veg: false,
    pick: false,
    description: "Tawa-fried prawns with a red pepper marinade.",
  },
  {
    name: "Chemmeen Roast",
    category: "seafood",
    price: 310,
    veg: false,
    pick: false,
    description: "Prawns cooked with tomato and spices.",
  },
  {
    name: "Karimeen Pollichathu",
    category: "seafood",
    price: 540,
    veg: false,
    pick: false,
    description:
      "Pearl spot marinated with spices, wrapped in banana leaf, and grilled or pan-fried.",
  },
  {
    name: "Varutharacha Kozhi Curry (2 pc)",
    category: "curries",
    price: 180,
    veg: false,
    pick: false,
    description:
      "Traditional Kerala-style chicken curry with roasted coconut and spices.",
  },
  {
    name: "Kozhi Mappas (2 pc)",
    category: "curries",
    price: 170,
    veg: false,
    pick: false,
    description:
      "Kerala-style chicken curry in a mildly spiced coconut milk gravy.",
  },
  {
    name: "Mutton Pepper Fry",
    category: "curries",
    price: 480,
    veg: false,
    pick: false,
    description:
      "Mutton cooked with onions, curry leaves, Wayanadan pepper, and fennel.",
  },
  {
    name: "Chicken Tikka Masala",
    category: "curries",
    price: 450,
    veg: false,
    pick: false,
    description:
      "Char-grilled chicken in a curry with spices, onion, tomato, cream, and herbs.",
  },
  {
    name: "Paneer Butter Masala",
    category: "vegetarian",
    price: 390,
    veg: true,
    pick: false,
    description: "Paneer cubes in a creamy tomato sauce with aromatic spices.",
  },
  {
    name: "Mushroom Pepper Masala",
    category: "vegetarian",
    price: 350,
    veg: true,
    pick: false,
    description: "Mushrooms cooked with black pepper, onions, and spices.",
  },
  {
    name: "Vegetable Manga Curry",
    category: "vegetarian",
    price: 240,
    veg: true,
    pick: false,
    description: "Kerala-style vegetables and raw mango in coconut gravy.",
  },
  {
    name: "Chicken Dum Biriyani",
    category: "breads",
    price: 270,
    veg: false,
    pick: true,
    description: "Kaima rice and chicken slow-cooked with spices.",
  },
  {
    name: "Fish Curry Pothi Choru",
    category: "breads",
    price: 199,
    veg: false,
    pick: false,
    description:
      "Kuruva rice, sides, fish fry, fish curry, and sambar wrapped in banana leaf.",
  },
  {
    name: "Special Pothichoru",
    category: "breads",
    price: 229,
    veg: false,
    pick: true,
    description:
      "Kuruva rice, sides, fish fry, chicken fry, fish curry, payasam, and sambar wrapped in banana leaf.",
  },
  {
    name: "Nei Choru (Ghee Rice)",
    category: "breads",
    price: 180,
    veg: true,
    pick: false,
    description: "Malabar-style ghee rice with aromatic spices.",
  },
  {
    name: "Kappa Thalichathu",
    category: "vegetarian",
    price: 190,
    veg: true,
    pick: false,
    description:
      "Steamed tapioca mashed with coconut, mustard, garlic, and curry leaves.",
  },
  {
    name: "Malabar Nool Porotta",
    category: "breads",
    price: 30,
    veg: true,
    pick: false,
    description: "Traditional Kerala porotta.",
  },
];

const categoryNames = {
  signatures: "Signature",
  seafood: "Seafood",
  curries: "Curries",
  breads: "Rice & breads",
  vegetarian: "Vegetarian",
};
const money = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

function setupMenu() {
  const grid = document.querySelector("#menu-grid");
  if (!grid) return;
  const search = document.querySelector("#menu-search");
  const vegOnly = document.querySelector("#veg-only");
  const picksOnly = document.querySelector("#chef-picks");
  const count = document.querySelector("#menu-count");
  const empty = document.querySelector("#menu-empty");
  let category = "all";

  function render() {
    const query = search.value.trim().toLocaleLowerCase();
    const filtered = dishes.filter((item) => {
      const matchesCategory = category === "all" || item.category === category;
      const matchesQuery =
        `${item.name} ${item.description} ${categoryNames[item.category]}`
          .toLocaleLowerCase()
          .includes(query);
      return (
        matchesCategory &&
        matchesQuery &&
        (!vegOnly.checked || item.veg) &&
        (!picksOnly.checked || item.pick)
      );
    });
    count.textContent = `${filtered.length} ${filtered.length === 1 ? "dish" : "dishes"}`;
    empty.hidden = filtered.length !== 0;
    grid.innerHTML = filtered
      .map(
        (item) => `<article class="menu-item">
      <div class="menu-item-head"><h3>${item.name}</h3><span class="diet-tag ${item.veg ? "" : "non-veg-tag"}">${item.veg ? "Vegetarian" : "Non-vegetarian"}</span>${item.pick ? '<span class="pick-tag">Bestseller</span>' : ""}</div>
      <span class="menu-price">₹${money.format(item.price)}</span>
      <p>${item.description}</p>
      <div class="item-actions"><span>${categoryNames[item.category]}</span></div>
    </article>`,
      )
      .join("");
  }

  document.querySelectorAll(".menu-tab").forEach((button) =>
    button.addEventListener("click", () => {
      category = button.dataset.category;
      document.querySelectorAll(".menu-tab").forEach((tab) => {
        const active = tab === button;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-pressed", String(active));
      });
      render();
    }),
  );
  [search, vegOnly, picksOnly].forEach((control) =>
    control.addEventListener("input", render),
  );
  render();
}

function setupNavigation() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");
  if (!toggle || !nav) return;
  const label = toggle.querySelector(".sr-only");
  const setOpenState = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    if (label)
      label.textContent = open ? "Close navigation" : "Open navigation";
  };
  const close = () => {
    setOpenState(false);
  };
  toggle.addEventListener("click", () => {
    setOpenState(!nav.classList.contains("is-open"));
  });
  nav
    .querySelectorAll("a")
    .forEach((link) => link.addEventListener("click", close));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });
}

function setupPhotoTools() {
  const targets = {
    hero: document.querySelector(".hero-art img"),
    chef: document.querySelector(".story-image img"),
    "fish-nirvana": document.querySelector(".dish-card img"),
  };
  Object.entries(targets).forEach(([slot, image]) => {
    const saved = localStorage.getItem(`rcp-photo-${slot}`);
    if (saved && image) image.src = saved;
  });
  document.querySelectorAll("[data-photo-slot]").forEach((input) =>
    input.addEventListener("change", async () => {
      const file = input.files?.[0];
      const image = targets[input.dataset.photoSlot];
      if (!file || !image) return;
      if (file.type !== "image/jpeg" || file.size > 12 * 1024 * 1024) {
        input.setCustomValidity("Choose a JPEG no larger than 12 MB.");
        input.reportValidity();
        input.setCustomValidity("");
        return;
      }
      const preview = URL.createObjectURL(file);
      image.src = preview;
      try {
        const response = await fetch(
          `/upload-photo?slot=${encodeURIComponent(input.dataset.photoSlot)}`,
          { method: "POST", body: file },
        );
        if (response.ok) {
          const result = await response.json();
          image.src = result.path;
          localStorage.removeItem(`rcp-photo-${input.dataset.photoSlot}`);
          URL.revokeObjectURL(preview);
          return;
        }
      } catch {
        /* The preview remains available for this browser session. */
      }
      if (file.size <= 2 * 1024 * 1024) {
        const reader = new FileReader();
        reader.onload = () => {
          try {
            localStorage.setItem(
              `rcp-photo-${input.dataset.photoSlot}`,
              reader.result,
            );
          } catch {}
        };
        reader.readAsDataURL(file);
      }
    }),
  );
}

function setupScrollReveals() {
  if (
    !("IntersectionObserver" in window) ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const targets = document.querySelectorAll(
    ".facts-grid > div, .story-grid > *, .section-heading, .dish-card, .menu-intro, .menu-toolbar, .menu-grid, .page-gallery-grid figure, .visit-grid > *, .footer-main",
  );
  if (!targets.length) return;

  targets.forEach((target) => target.classList.add("motion-reveal"));
  document.body.classList.add("motion-ready");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
  );
  targets.forEach((target) => observer.observe(target));
}

document.addEventListener("DOMContentLoaded", () => {
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();
  setupMenu();
  setupNavigation();
  setupPhotoTools();
  setupScrollReveals();
});
