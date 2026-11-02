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

const goalMap = {
  loseWeight: "Lose weight",
  maintain: "Maintain",
  gainMuscle: "Gain muscle"
};

const recommendationList = document.getElementById("recommendationList");
const dishList = document.getElementById("dishList");
const goalPills = document.querySelectorAll(".goal-pill");

let activeGoal = "loseWeight";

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
            <button class="small-btn">Add</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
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

function setActiveGoal(goal) {
  activeGoal = goal;
  goalPills.forEach((pill) => {
    pill.classList.toggle("active", pill.dataset.goal === goal);
  });

  const summaryTitle = document.querySelector(".summary-heading h2");
  const summaryChip = document.querySelector(".chip");

  if (goal === "loseWeight") {
    summaryTitle.textContent = "1,650 kcal";
    summaryChip.textContent = "On track";
    summaryChip.className = "chip green";
  } else if (goal === "maintain") {
    summaryTitle.textContent = "2,000 kcal";
    summaryChip.textContent = "Balanced";
    summaryChip.className = "chip";
    summaryChip.style.background = "rgba(255, 184, 77, 0.12)";
    summaryChip.style.color = "#a56600";
  } else {
    summaryTitle.textContent = "2,300 kcal";
    summaryChip.textContent = "Muscle focus";
    summaryChip.className = "chip";
    summaryChip.style.background = "rgba(29, 187, 115, 0.12)";
    summaryChip.style.color = "#0f7a4d";
  }

  renderRecommendations(goal);
}

goalPills.forEach((pill) => {
  pill.addEventListener("click", () => setActiveGoal(pill.dataset.goal));
});

renderRecommendations(activeGoal);
renderDishExplorer();
