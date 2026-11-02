const goalConfig = {
  loseWeight: {
    target: 1650,
    proteinGoal: 110,
    status: "On track",
    statusClass: "success"
  },
  maintain: {
    target: 2000,
    proteinGoal: 100,
    status: "Balanced",
    statusClass: "warning"
  },
  gainMuscle: {
    target: 2300,
    proteinGoal: 135,
    status: "Muscle focus",
    statusClass: "success"
  }
};

const dishes = [
  {
    id: 1,
    name: "Grilled Chicken Bowl",
    emoji: "🍗",
    calories: 420,
    protein: 38,
    carbs: 30,
    fat: 12,
    tag: "High protein",
    goalScores: {
      loseWeight: 95,
      maintain: 88,
      gainMuscle: 90
    }
  },
  {
    id: 2,
    name: "Salmon Rice Plate",
    emoji: "🍣",
    calories: 490,
    protein: 34,
    carbs: 42,
    fat: 18,
    tag: "Omega-3",
    goalScores: {
      loseWeight: 80,
      maintain: 92,
      gainMuscle: 86
    }
  },
  {
    id: 3,
    name: "Veggie Quinoa Salad",
    emoji: "🥗",
    calories: 360,
    protein: 19,
    carbs: 34,
    fat: 14,
    tag: "Fiber rich",
    goalScores: {
      loseWeight: 94,
      maintain: 87,
      gainMuscle: 72
    }
  },
  {
    id: 4,
    name: "Turkey Avocado Wrap",
    emoji: "🌯",
    calories: 410,
    protein: 29,
    carbs: 28,
    fat: 20,
    tag: "Easy lunch",
    goalScores: {
      loseWeight: 88,
      maintain: 89,
      gainMuscle: 80
    }
  },
  {
    id: 5,
    name: "Lentil Soup Bowl",
    emoji: "🥘",
    calories: 330,
    protein: 18,
    carbs: 32,
    fat: 9,
    tag: "Low calorie",
    goalScores: {
      loseWeight: 93,
      maintain: 79,
      gainMuscle: 68
    }
  },
  {
    id: 6,
    name: "Greek Yogurt Parfait",
    emoji: "🥣",
    calories: 280,
    protein: 25,
    carbs: 20,
    fat: 8,
    tag: "Breakfast",
    goalScores: {
      loseWeight: 88,
      maintain: 84,
      gainMuscle: 76
    }
  },
  {
    id: 7,
    name: "Tofu Stir Fry",
    emoji: "🥦",
    calories: 390,
    protein: 24,
    carbs: 26,
    fat: 16,
    tag: "Plant protein",
    goalScores: {
      loseWeight: 90,
      maintain: 82,
      gainMuscle: 75
    }
  },
  {
    id: 8,
    name: "Egg & Oat Bowl",
    emoji: "🍳",
    calories: 350,
    protein: 26,
    carbs: 27,
    fat: 13,
    tag: "Balanced",
    goalScores: {
      loseWeight: 86,
      maintain: 83,
      gainMuscle: 88
    }
  }
];

const mealsLog = [
  { name: "Breakfast", calories: 320, icon: "🥣" },
  { name: "Lunch", calories: 460, icon: "🥗" },
  { name: "Snack", calories: 180, icon: "🍏" }
];

const goalPills = document.querySelectorAll(".goal-pill");
const recommendationList = document.getElementById("recommendationList");
const dishList = document.getElementById("dishList");
const mealLogList = document.getElementById("mealLogList");
const addMealBtn = document.getElementById("addMealBtn");
const themeToggle = document.getElementById("themeToggle");

const dailyGoalValue = document.getElementById("dailyGoalValue");
const consumedCalories = document.getElementById("consumedCalories");
const remainingCalories = document.getElementById("remainingCalories");
const proteinValue = document.getElementById("proteinValue");
const progressPercent = document.getElementById("progressPercent");
const trackerFill = document.getElementById("trackerFill");
const goalStatusChip = document.getElementById("goalStatusChip");
const trackerConsumedText = document.getElementById("trackerConsumedText");
const trackerTargetText = document.getElementById("trackerTargetText");
const progressRing = document.querySelector(".progress-ring");

let activeGoal = "loseWeight";
let consumed = 680;
let protein = 76;

function getRecommendedDishes(goal) {
  return [...dishes]
    .sort((a, b) => b.goalScores[goal] - a.goalScores[goal])
    .slice(0, 3);
}

function renderRecommendations(goal) {
  const recommended = getRecommendedDishes(goal);

  recommendationList.innerHTML = recommended
    .map(
      (dish) => `
        <article class="meal-card">
          <div class="meal-image">${dish.emoji}</div>
          <div class="meal-content">
            <h4>${dish.name}</h4>
            <div class="meal-meta">
              <span class="badge">${dish.tag}</span>
              <span class="badge">${dish.protein}g protein</span>
            </div>
            <div class="meal-info">
              <div>
                <strong>${dish.calories}</strong>
                <small> kcal</small>
              </div>
              <button class="small-btn" data-add-dish="${dish.id}">Add</button>
            </div>
          </div>
        </article>
      `
    )
    .join("");

  recommendationList.querySelectorAll("[data-add-dish]").forEach((button) => {
    button.addEventListener("click", () => addDishToLog(button.dataset.addDish));
  });
}

function renderDishExplorer() {
  dishList.innerHTML = `
    <div class="meal-list">
      ${dishes
        .map(
          (dish) => `
            <article class="dish-card">
              <div class="dish-thumb">${dish.emoji}</div>
              <div class="dish-card-content">
                <h4>${dish.name}</h4>
                <div class="dish-row">
                  <span class="dish-tag">${dish.tag}</span>
                  <span class="dish-calories">${dish.calories} kcal</span>
                </div>
              </div>
            </article>
          `
        )
        .join("")}
    </div>
  `;
}

function renderMealLog() {
  const total = mealsLog.reduce((sum, meal) => sum + meal.calories, 0);
  consumed = total;
  const config = goalConfig[activeGoal];
  const remaining = Math.max(config.target - total, 0);

  consumedCalories.textContent = total;
  remainingCalories.textContent = remaining;
  proteinValue.textContent = `${protein}g`;

  const percent = Math.min((total / config.target) * 100, 100);
  progressPercent.textContent = `${Math.round(percent)}%`;
  progressRing.style.setProperty("--progress", Math.round(percent));

  trackerFill.style.width = `${Math.min(percent, 100)}%`;
  trackerConsumedText.textContent = total;
  trackerTargetText.textContent = config.target;

  mealLogList.innerHTML = mealsLog
    .map(
      (meal) => `
        <div class="log-item">
          <div class="log-item-main">
            <div class="log-icon">${meal.icon}</div>
            <div class="log-copy">
              <strong>${meal.name}</strong>
              <span>Balanced meal</span>
            </div>
          </div>
          <div class="log-kcal">${meal.calories} kcal</div>
        </div>
      `
    )
    .join("");
}

function updateGoalUI(goal) {
  const config = goalConfig[goal];

  dailyGoalValue.textContent = `${config.target.toLocaleString()} kcal`;
  goalStatusChip.textContent = config.status;
  goalStatusChip.className = `chip ${config.statusClass}`;
  proteinValue.textContent = `${protein}g`;

  const remaining = Math.max(config.target - consumed, 0);
  remainingCalories.textContent = remaining;

  trackerTargetText.textContent = config.target;
  trackerFill.style.width = `${Math.min((consumed / config.target) * 100, 100)}%`;

  const ringPercent = Math.min((consumed / config.target) * 100, 100);
  progressPercent.textContent = `${Math.round(ringPercent)}%`;
  progressRing.style.setProperty("--progress", Math.round(ringPercent));
}

function setActiveGoal(goal) {
  activeGoal = goal;
  goalPills.forEach((pill) => {
    pill.classList.toggle("active", pill.dataset.goal === goal);
  });

  const config = goalConfig[goal];
  dailyGoalValue.textContent = `${config.target.toLocaleString()} kcal`;
  goalStatusChip.textContent = config.status;
  goalStatusChip.className = `chip ${config.statusClass}`;
  trackerTargetText.textContent = config.target;

  renderRecommendations(goal);
  updateGoalUI(goal);
}

function addDishToLog(dishId) {
  const dish = dishes.find((item) => item.id === Number(dishId));
  if (!dish) return;

  const mealTypeMap = ["Breakfast", "Lunch", "Snack", "Dinner"];
  const chosenType = mealTypeMap[Math.floor(Math.random() * mealTypeMap.length)];

  mealsLog.push({
    name: chosenType,
    calories: dish.calories,
    icon: dish.emoji
  });

  protein += Math.round(dish.protein / 2);

  renderMealLog();
  updateGoalUI(activeGoal);
}

addMealBtn.addEventListener("click", () => {
  const nextMeal = dishes[Math.floor(Math.random() * dishes.length)];
  mealsLog.push({
    name: "Added meal",
    calories: nextMeal.calories,
    icon: nextMeal.emoji
  });

  protein += Math.round(nextMeal.protein / 2);
  renderMealLog();
  updateGoalUI(activeGoal);
});

themeToggle.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("theme-light");
  themeToggle.textContent = isLight ? "🌙" : "☀️";
  themeToggle.setAttribute("aria-pressed", String(isLight));
});

goalPills.forEach((pill) => {
  pill.addEventListener("click", () => setActiveGoal(pill.dataset.goal));
});

renderRecommendations(activeGoal);
renderDishExplorer();
renderMealLog();
updateGoalUI(activeGoal);
