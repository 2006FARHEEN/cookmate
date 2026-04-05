const RECIPES = [
  {
    name: "Omelette",
    emoji: "🍳",
    cookTime: "10 min",
    difficulty: "Easy",
    servings: 1,
    ingredients: ["eggs", "butter", "salt", "pepper", "cheese", "onion"],
    steps: [
      "Crack 2–3 eggs into a bowl, add salt and pepper, and whisk well.",
      "Heat butter in a non-stick pan over medium heat.",
      "Pour in the egg mixture and let it set slightly on the edges.",
      "Add cheese and any fillings on one half.",
      "Fold the omelette in half and slide onto a plate. Serve hot."
    ]
  },
  {
    name: "Fried Rice",
    emoji: "🍚",
    cookTime: "20 min",
    difficulty: "Easy",
    servings: 2,
    ingredients: ["rice", "eggs", "soy sauce", "garlic", "onion", "oil", "carrot", "peas"],
    steps: [
      "Cook rice and let it cool completely (day-old rice works best).",
      "Heat oil in a wok or large pan over high heat.",
      "Sauté garlic and onion until fragrant, about 1 minute.",
      "Add carrots and peas, stir-fry for 2 minutes.",
      "Push veggies aside, scramble eggs in the pan.",
      "Add rice and soy sauce, toss everything together for 3–4 minutes. Serve hot."
    ]
  },
  {
    name: "Tomato Soup",
    emoji: "🍅",
    cookTime: "25 min",
    difficulty: "Easy",
    servings: 2,
    ingredients: ["tomatoes", "onion", "garlic", "butter", "salt", "pepper", "cream", "basil"],
    steps: [
      "Sauté onion and garlic in butter until soft.",
      "Add chopped tomatoes, salt, and pepper. Cook for 10 minutes.",
      "Blend the mixture until smooth.",
      "Return to pan, stir in cream and simmer for 5 minutes.",
      "Garnish with basil and serve with bread."
    ]
  },
  {
    name: "Pasta",
    emoji: "🍝",
    cookTime: "20 min",
    difficulty: "Easy",
    servings: 2,
    ingredients: ["pasta", "tomatoes", "garlic", "olive oil", "salt", "pepper", "basil", "parmesan"],
    steps: [
      "Boil pasta in salted water until al dente. Reserve ½ cup pasta water.",
      "Heat olive oil in a pan, sauté garlic for 1 minute.",
      "Add crushed tomatoes, salt, and pepper. Simmer 10 minutes.",
      "Toss pasta in the sauce, adding pasta water to loosen if needed.",
      "Top with basil and parmesan. Serve immediately."
    ]
  },
  {
    name: "Grilled Cheese",
    emoji: "🧀",
    cookTime: "10 min",
    difficulty: "Easy",
    servings: 1,
    ingredients: ["bread", "cheese", "butter"],
    steps: [
      "Butter one side of each bread slice.",
      "Place one slice butter-side down in a pan over medium heat.",
      "Layer cheese on top, then place the second slice butter-side up.",
      "Cook until golden brown, about 3 minutes, then flip.",
      "Cook the other side until golden and cheese is melted. Serve hot."
    ]
  },
  {
    name: "Pancakes",
    emoji: "🥞",
    cookTime: "20 min",
    difficulty: "Easy",
    servings: 2,
    ingredients: ["flour", "eggs", "milk", "butter", "sugar", "baking powder", "salt"],
    steps: [
      "Mix flour, sugar, baking powder, and salt in a bowl.",
      "In another bowl, whisk eggs, milk, and melted butter.",
      "Combine wet and dry ingredients until just mixed (lumps are fine).",
      "Heat a greased pan over medium heat.",
      "Pour ¼ cup batter per pancake. Cook until bubbles form, then flip.",
      "Cook 1 more minute. Serve with syrup or fruit."
    ]
  },
  {
    name: "Banana Smoothie",
    emoji: "🍌",
    cookTime: "5 min",
    difficulty: "Easy",
    servings: 1,
    ingredients: ["banana", "milk", "yogurt", "honey", "ice"],
    steps: [
      "Peel and slice the banana.",
      "Add banana, milk, yogurt, and honey to a blender.",
      "Add a few ice cubes.",
      "Blend until smooth and creamy.",
      "Pour into a glass and serve immediately."
    ]
  },
  {
    name: "Vegetable Stir Fry",
    emoji: "🥦",
    cookTime: "15 min",
    difficulty: "Easy",
    servings: 2,
    ingredients: ["broccoli", "carrot", "bell pepper", "garlic", "soy sauce", "oil", "ginger", "onion"],
    steps: [
      "Chop all vegetables into bite-sized pieces.",
      "Heat oil in a wok over high heat.",
      "Add garlic and ginger, stir-fry for 30 seconds.",
      "Add harder vegetables (carrot, broccoli) first, cook 3 minutes.",
      "Add bell pepper and onion, cook 2 more minutes.",
      "Drizzle soy sauce, toss well, and serve over rice."
    ]
  },
  {
    name: "Dal Tadka",
    emoji: "🫘",
    cookTime: "30 min",
    difficulty: "Medium",
    servings: 3,
    ingredients: ["lentils", "onion", "tomatoes", "garlic", "ginger", "cumin", "turmeric", "oil", "salt", "coriander"],
    steps: [
      "Rinse lentils and pressure cook with turmeric and salt until soft.",
      "Heat oil in a pan, add cumin seeds and let them splutter.",
      "Add onion and sauté until golden brown.",
      "Add garlic, ginger, and tomatoes. Cook until oil separates.",
      "Pour the cooked dal into the pan, mix well, and simmer 5 minutes.",
      "Garnish with coriander and serve with rice or roti."
    ]
  },
  {
    name: "Poha",
    emoji: "🌾",
    cookTime: "15 min",
    difficulty: "Easy",
    servings: 2,
    ingredients: ["flattened rice", "onion", "potato", "mustard seeds", "turmeric", "oil", "salt", "lemon", "coriander", "peanuts"],
    steps: [
      "Rinse flattened rice in water and drain. Let it sit for 5 minutes.",
      "Heat oil, add mustard seeds and let them splutter.",
      "Add peanuts and fry until golden.",
      "Add onion and potato, cook until potato is tender.",
      "Add turmeric and salt, then fold in the poha gently.",
      "Cook for 2 minutes, squeeze lemon juice, garnish with coriander."
    ]
  },
  {
    name: "Upma",
    emoji: "🥣",
    cookTime: "20 min",
    difficulty: "Easy",
    servings: 2,
    ingredients: ["semolina", "onion", "mustard seeds", "curry leaves", "green chili", "oil", "salt", "water", "cashews"],
    steps: [
      "Dry roast semolina in a pan until lightly golden. Set aside.",
      "Heat oil, add mustard seeds, curry leaves, and cashews.",
      "Add onion and green chili, sauté until soft.",
      "Add 2 cups water and salt, bring to a boil.",
      "Slowly add semolina while stirring continuously to avoid lumps.",
      "Cover and cook on low heat for 3 minutes. Serve hot."
    ]
  },
  {
    name: "Aloo Paratha",
    emoji: "🫓",
    cookTime: "35 min",
    difficulty: "Medium",
    servings: 2,
    ingredients: ["flour", "potato", "onion", "green chili", "cumin", "salt", "butter", "coriander"],
    steps: [
      "Knead flour with water and salt into a soft dough. Rest 20 minutes.",
      "Boil and mash potatoes. Mix with onion, chili, cumin, and coriander.",
      "Divide dough into balls. Flatten each, place filling in center.",
      "Seal the edges and roll out gently into a flat circle.",
      "Cook on a hot tawa with butter until golden spots appear on both sides.",
      "Serve hot with yogurt or pickle."
    ]
  },
  {
    name: "Rajma",
    emoji: "🫘",
    cookTime: "45 min",
    difficulty: "Medium",
    servings: 3,
    ingredients: ["kidney beans", "onion", "tomatoes", "garlic", "ginger", "cumin", "garam masala", "oil", "salt", "coriander"],
    steps: [
      "Soak kidney beans overnight and pressure cook until soft.",
      "Heat oil, add cumin seeds, then onion. Sauté until golden.",
      "Add garlic, ginger, and tomatoes. Cook until masala is thick.",
      "Add garam masala and salt, cook 2 more minutes.",
      "Add cooked beans with some water, simmer 15 minutes.",
      "Garnish with coriander and serve with rice."
    ]
  },
  {
    name: "Pulao",
    emoji: "🍛",
    cookTime: "30 min",
    difficulty: "Easy",
    servings: 3,
    ingredients: ["rice", "onion", "carrot", "peas", "bay leaf", "cumin", "oil", "salt", "cloves", "cinnamon"],
    steps: [
      "Wash and soak rice for 20 minutes.",
      "Heat oil, add whole spices (bay leaf, cloves, cinnamon, cumin).",
      "Add onion and sauté until golden.",
      "Add carrot and peas, cook for 3 minutes.",
      "Add drained rice and stir gently for 2 minutes.",
      "Add 1.5x water and salt, bring to boil, then simmer covered for 15 minutes."
    ]
  },
  {
    name: "Khichdi",
    emoji: "🥘",
    cookTime: "25 min",
    difficulty: "Easy",
    servings: 2,
    ingredients: ["rice", "lentils", "turmeric", "cumin", "ghee", "salt", "ginger", "asafoetida"],
    steps: [
      "Wash rice and lentils together and soak for 15 minutes.",
      "Heat ghee in a pressure cooker, add cumin and asafoetida.",
      "Add ginger and sauté for 30 seconds.",
      "Add rice and lentils, turmeric, and salt.",
      "Add 3 cups water, pressure cook for 3 whistles.",
      "Mash slightly and serve hot with ghee on top."
    ]
  }
];

// --- State ---
let userIngredients = [];

// --- DOM refs ---
const input       = document.getElementById('ingredient-input');
const addBtn      = document.getElementById('add-btn');
const clearBtn    = document.getElementById('clear-btn');
const findBtn     = document.getElementById('find-btn');
const tagsEl      = document.getElementById('tags-container');
const resultsEl   = document.getElementById('results-section');
const headingEl   = document.getElementById('results-heading');
const gridEl      = document.getElementById('recipe-grid');
const overlay     = document.getElementById('modal-overlay');
const modalClose  = document.getElementById('modal-close');

// --- Ingredient logic ---
function addIngredient() {
  const val = input.value.trim().toLowerCase();
  if (!val || userIngredients.includes(val)) { input.value = ''; return; }
  userIngredients.push(val);
  input.value = '';
  renderTags();
}

function removeIngredient(ing) {
  userIngredients = userIngredients.filter(i => i !== ing);
  renderTags();
}

function renderTags() {
  tagsEl.innerHTML = '';
  userIngredients.forEach(ing => {
    const tag = document.createElement('span');
    tag.className = 'tag';
    tag.innerHTML = `${ing} <button aria-label="Remove ${ing}" onclick="removeIngredient('${ing}')">&times;</button>`;
    tagsEl.appendChild(tag);
  });
}

// --- Recipe matching ---
function getMatchCount(recipe) {
  return recipe.ingredients.filter(ing =>
    userIngredients.some(u => ing.toLowerCase().includes(u) || u.includes(ing.toLowerCase()))
  ).length;
}

function findRecipes() {
  if (userIngredients.length === 0) {
    headingEl.textContent = 'Add some ingredients first!';
    gridEl.innerHTML = '';
    resultsEl.classList.remove('hidden');
    return;
  }

  const scored = RECIPES
    .map(r => ({ ...r, matchCount: getMatchCount(r) }))
    .filter(r => r.matchCount > 0)
    .sort((a, b) => b.matchCount - a.matchCount);

  resultsEl.classList.remove('hidden');

  if (scored.length === 0) {
    headingEl.textContent = 'No matching recipes found. Try adding more ingredients.';
    gridEl.innerHTML = '';
    return;
  }

  headingEl.textContent = `Found ${scored.length} recipe${scored.length > 1 ? 's' : ''} matching your ingredients`;
  gridEl.innerHTML = '';

  scored.forEach((recipe, i) => {
    const pct = Math.round((recipe.matchCount / recipe.ingredients.length) * 100);
    const card = document.createElement('div');
    card.className = 'recipe-card';
    card.style.animationDelay = `${i * 0.05}s`;
    card.innerHTML = `
      <div class="card-emoji">${recipe.emoji}</div>
      <div class="card-name">${recipe.name}</div>
      <div class="card-meta">
        <span>⏱ ${recipe.cookTime}</span>
        <span>📊 ${recipe.difficulty}</span>
        <span>🍽 ${recipe.servings} serving${recipe.servings > 1 ? 's' : ''}</span>
      </div>
      <div class="match-bar-wrap"><div class="match-bar" style="width:${pct}%"></div></div>
      <div class="match-label">${recipe.matchCount} / ${recipe.ingredients.length} ingredients matched</div>
    `;
    card.addEventListener('click', () => openModal(recipe));
    gridEl.appendChild(card);
  });
}

// --- Modal ---
function openModal(recipe) {
  document.getElementById('modal-emoji').textContent  = recipe.emoji;
  document.getElementById('modal-title').textContent  = recipe.name;
  document.getElementById('modal-meta').innerHTML =
    `<span>⏱ ${recipe.cookTime}</span><span>📊 ${recipe.difficulty}</span><span>🍽 ${recipe.servings} serving${recipe.servings > 1 ? 's' : ''}</span>`;

  const ingList = document.getElementById('modal-ingredients');
  ingList.innerHTML = '';
  recipe.ingredients.forEach(ing => {
    const li = document.createElement('li');
    li.textContent = ing;
    const have = userIngredients.some(u => ing.toLowerCase().includes(u) || u.includes(ing.toLowerCase()));
    if (have) li.classList.add('have');
    ingList.appendChild(li);
  });

  const stepsList = document.getElementById('modal-steps');
  stepsList.innerHTML = '';
  recipe.steps.forEach(step => {
    const li = document.createElement('li');
    li.textContent = step;
    stepsList.appendChild(li);
  });

  overlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  overlay.classList.add('hidden');
  document.body.style.overflow = '';
}

// --- Event listeners ---
addBtn.addEventListener('click', addIngredient);
input.addEventListener('keydown', e => { if (e.key === 'Enter') addIngredient(); });
clearBtn.addEventListener('click', () => { userIngredients = []; renderTags(); });
findBtn.addEventListener('click', findRecipes);
modalClose.addEventListener('click', closeModal);
overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
