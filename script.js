:root {
  --bg: #0d1516;
  --bg-2: #111c1b;
  --card: #121d1d;
  --card-strong: #162724;
  --primary: #34d399;
  --primary-dark: #b8f4d8;
  --primary-soft: rgba(52, 211, 153, 0.18);
  --text: #ebf7f1;
  --muted: #99ad9f;
  --line: rgba(255, 255, 255, 0.08);
  --warning: #fbbf24;
  --warning-soft: rgba(251, 191, 36, 0.16);
  --shadow: 0 20px 40px rgba(0, 0, 0, 0.26);
  --danger: #fb7185;
  --chip-bg: rgba(52, 211, 153, 0.16);
  --button-soft: rgba(255, 255, 255, 0.04);
  --track: #1b2d2a;
  --tracker-track: #20312f;
  --glass: rgba(18, 28, 29, 0.86);
}

body.theme-light {
  --bg: #f5faf7;
  --bg-2: #edf9f2;
  --card: #ffffff;
  --card-strong: #f4fbf7;
  --primary: #1dbb73;
  --primary-dark: #0d7d4e;
  --primary-soft: rgba(29, 187, 115, 0.12);
  --text: #1e2c2f;
  --muted: #6d7d7a;
  --line: #e8efeb;
  --warning: #ffb84d;
  --warning-soft: rgba(255, 184, 77, 0.12);
  --shadow: 0 16px 36px rgba(19, 31, 24, 0.08);
  --danger: #ff6b6b;
  --chip-bg: rgba(29, 187, 115, 0.12);
  --button-soft: rgba(21, 36, 31, 0.04);
  --track: #eaf2ee;
  --tracker-track: #ebf0ee;
  --glass: rgba(255, 255, 255, 0.78);
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  min-height: 100vh;
  font-family: "Inter", sans-serif;
  background: radial-gradient(circle at top, var(--bg-2) 0%, var(--bg) 58%);
  color: var(--text);
  display: grid;
  place-items: center;
  transition: background 0.25s ease, color 0.25s ease;
}

button {
  font: inherit;
}

.hidden {
  display: none !important;
}

.app-shell {
  position: relative;
  width: 100%;
  max-width: 430px;
  min-height: 100vh;
  padding: 22px 18px 100px;
  background: transparent;
}

.topbar,
.goal-header,
.hero-card,
.tracker-header,
.section-header,
.meal-row,
.meal-info,
.bottom-nav,
.header-actions,
.plan-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.topbar {
  margin-bottom: 20px;
}

.eyebrow {
  margin: 0 0 6px;
  color: var(--muted);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

h1 {
  margin: 0;
  font-size: 30px;
  line-height: 1.1;
}

.header-actions {
  gap: 10px;
}

.icon-btn {
  width: 38px;
  height: 38px;
  border: 1px solid var(--line);
  background: var(--card);
  border-radius: 12px;
  box-shadow: var(--shadow);
  font-size: 18px;
  color: var(--text);
}

.avatar {
  width: 46px;
  height: 46px;
  border-radius: 16px;
  background: linear-gradient(135deg, var(--primary), #8de6b9);
  display: grid;
  place-items: center;
  color: #062915;
  font-weight: 800;
}

.large-avatar {
  width: 80px;
  height: 80px;
  margin: 0 auto 12px;
  border-radius: 24px;
  font-size: 32px;
}

.goal-box {
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 24px;
  padding: 16px;
  box-shadow: var(--shadow);
}

.goal-header {
  margin-bottom: 14px;
}

.goal-header span,
.label,
.stat-label,
.muted-text {
  color: var(--muted);
}

.goal-header span {
  font-size: 13px;
  font-weight: 700;
}

.small-btn,
.add-meal-btn,
.text-link {
  border: none;
  cursor: pointer;
}

.small-btn {
  background: var(--primary-soft);
  color: var(--primary-dark);
  font-weight: 700;
  border-radius: 10px;
  padding: 7px 10px;
}

.small-btn.danger {
  background: rgba(251, 113, 133, 0.14);
  color: #ffb1bf;
}

.goal-selector {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.goal-pill {
  flex: 1;
  padding: 10px 10px;
  border-radius: 12px;
  border: 1px solid var(--line);
  background: var(--button-soft);
  color: var(--muted);
  font-weight: 700;
  cursor: pointer;
  transition: 0.2s ease;
}

.goal-pill.active {
  background: linear-gradient(135deg, var(--primary), #7ae4b0);
  border-color: rgba(255, 255, 255, 0.1);
  color: #0d1d1d;
  box-shadow: 0 10px 22px rgba(52, 211, 153, 0.28);
}

.hero-card {
  background: linear-gradient(135deg, rgba(19, 31, 31, 0.9), rgba(17, 28, 25, 0.92));
  border: 1px solid rgba(52, 211, 153, 0.12);
  border-radius: 28px;
  padding: 18px 18px 14px;
  margin-top: 18px;
  box-shadow: var(--shadow);
}

body.theme-light .hero-card {
  background: linear-gradient(135deg, #ffffff 0%, #f0faf6 100%);
}

.hero-copy h2 {
  margin: 6px 0 10px;
  font-size: 34px;
  line-height: 1.1;
}

.hero-meta {
  display: flex;
  align-items: center;
  gap: 8px;
}

.label {
  margin: 0;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.chip {
  display: inline-flex;
  align-items: center;
  border-radius: 999px;
  padding: 7px 10px;
  font-size: 11px;
  font-weight: 800;
}

.chip.success {
  background: var(--chip-bg);
  color: var(--primary-dark);
}

.chip.warning {
  background: var(--warning-soft);
  color: #d8a137;
}

.progress-ring-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
}

.progress-ring {
  --progress: 42;
  width: 96px;
  height: 96px;
  border-radius: 50%;
  background: conic-gradient(var(--primary) calc(var(--progress) * 1%), var(--tracker-track) 0);
  display: grid;
  place-items: center;
  box-shadow: inset 0 0 0 6px rgba(255, 255, 255, 0.03);
}

.progress-ring-inner {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: var(--card);
  display: grid;
  place-items: center;
  font-size: 18px;
  font-weight: 800;
  color: var(--text);
}

.stats-grid {
  margin-top: 18px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.stat-card {
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 20px;
  padding: 14px 12px;
  box-shadow: var(--shadow);
}

.stat-card.accent {
  background: linear-gradient(180deg, rgba(52, 211, 153, 0.12), rgba(18, 28, 29, 0.18));
}

body.theme-light .stat-card.accent {
  background: linear-gradient(180deg, rgba(29, 187, 115, 0.08), rgba(255, 255, 255, 0.95));
}

.stat-label {
  display: block;
  margin-bottom: 8px;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.stat-card strong {
  font-size: 22px;
  line-height: 1.2;
}

.stat-card small {
  display: block;
  margin-top: 4px;
  color: var(--muted);
  font-weight: 700;
}

.calorie-tracker {
  margin-top: 22px;
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 24px;
  padding: 16px;
  box-shadow: var(--shadow);
}

.tracker-header {
  margin-bottom: 14px;
}

.tracker-header h3,
.section-header h3,
.profile-card h3 {
  margin: 0;
  font-size: 18px;
}

.text-link {
  background: none;
  color: var(--primary-dark);
  font-weight: 700;
  padding: 0;
}

.tracker-bar {
  position: relative;
  width: 100%;
  height: 14px;
  background: var(--track);
  border-radius: 999px;
  overflow: hidden;
}

.tracker-fill {
  height: 100%;
  width: 42%;
  background: linear-gradient(90deg, var(--primary), #80f0c1);
  border-radius: inherit;
}

.tracker-legend {
  display: flex;
  justify-content: space-between;
  margin-top: 12px;
  color: var(--muted);
  font-size: 12px;
  font-weight: 600;
}

.section-header {
  margin: 24px 2px 12px;
}

.section-header h3 {
  font-size: 18px;
}

.small-gap {
  margin-top: 10px;
}

.add-meal-btn {
  background: var(--primary-soft);
  color: var(--primary-dark);
  padding: 8px 10px;
  border-radius: 10px;
  font-weight: 800;
}

.view-panel {
  display: block;
}

.diet-list,
.meal-log-list,
.dish-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.diet-card {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 14px;
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 22px;
  padding: 14px 16px;
  box-shadow: var(--shadow);
  color: var(--text);
  text-align: left;
  cursor: pointer;
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.diet-card:hover,
.diet-card.active {
  transform: translateY(-1px);
  border-color: rgba(52, 211, 153, 0.5);
}

.diet-card.active {
  background: linear-gradient(135deg, rgba(52, 211, 153, 0.12), rgba(18, 28, 29, 0.18));
}

.diet-card-icon {
  width: 56px;
  height: 56px;
  display: grid;
  place-items: center;
  border-radius: 16px;
  background: linear-gradient(135deg, rgba(52, 211, 153, 0.18), rgba(255, 255, 255, 0.03));
  font-size: 28px;
}

.diet-card-copy {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.diet-card-copy strong {
  font-size: 18px;
}

.diet-card-copy span {
  color: var(--muted);
  font-size: 12px;
  font-weight: 600;
}

.meal-plan-section {
  margin-top: 8px;
}

.diet-empty,
.stats-summary-card,
.profile-card {
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 18px 16px;
  box-shadow: var(--shadow);
}

.diet-empty {
  color: var(--muted);
  text-align: center;
}

.stats-summary-card {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  color: var(--muted);
  font-weight: 600;
}

.summary-row strong {
  color: var(--text);
}

.profile-card {
  text-align: center;
}

.profile-card p {
  margin: 8px 0 0;
  color: var(--muted);
}

.meal-card {
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 22px;
  padding: 14px;
  box-shadow: var(--shadow);
  display: flex;
  gap: 12px;
}

.meal-image {
  width: 90px;
  min-width: 90px;
  height: 90px;
  border-radius: 18px;
  background: linear-gradient(135deg, rgba(52, 211, 153, 0.18), rgba(18, 28, 29, 0.08));
  display: grid;
  place-items: center;
  font-size: 34px;
}

.meal-card h4 {
  margin: 0 0 8px;
  font-size: 17px;
}

.meal-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 8px;
}

.badge {
  display: inline-flex;
  align-items: center;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.04);
  color: var(--muted);
  padding: 7px 9px;
  font-size: 11px;
  font-weight: 700;
}

.meal-info {
  gap: 12px;
}

.meal-info strong {
  font-size: 20px;
  color: var(--text);
}

.meal-info small {
  color: var(--muted);
  font-weight: 700;
}

.meal-info .small-btn {
  padding: 8px 12px;
}

.meal-log-list {
  margin-bottom: 4px;
}

.log-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 14px 12px;
  box-shadow: var(--shadow);
}

.log-item-main {
  display: flex;
  align-items: center;
  gap: 12px;
}

.log-icon {
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  border-radius: 12px;
  font-size: 24px;
  background: linear-gradient(135deg, rgba(52, 211, 153, 0.13), rgba(255, 255, 255, 0.03));
}

.log-copy strong {
  display: block;
  font-size: 15px;
  margin-bottom: 3px;
}

.log-copy span {
  color: var(--muted);
  font-size: 12px;
  font-weight: 600;
}

.log-kcal {
  font-weight: 800;
  font-size: 15px;
}

.meal-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.dish-card {
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 22px;
  overflow: hidden;
  box-shadow: var(--shadow);
}

.dish-thumb {
  height: 110px;
  background: linear-gradient(135deg, rgba(52, 211, 153, 0.14), rgba(255, 255, 255, 0.03));
  display: grid;
  place-items: center;
  font-size: 42px;
}

.dish-card-content {
  padding: 14px 12px 16px;
}

.dish-card h4 {
  margin: 0 0 4px;
  font-size: 16px;
}

.dish-row,
.dish-card-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 10px;
  gap: 8px;
}

.dish-tag {
  background: var(--primary-soft);
  color: var(--primary-dark);
  padding: 7px 8px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 800;
}

.dish-calories {
  font-size: 13px;
  color: var(--muted);
  font-weight: 700;
}

.bottom-nav {
  position: fixed;
  left: 50%;
  bottom: 18px;
  transform: translateX(-50%);
  width: min(430px, calc(100% - 18px));
  padding: 10px 18px;
  background: var(--glass);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 22px;
  box-shadow: 0 18px 28px rgba(0, 0, 0, 0.24);
  gap: 10px;
}

.nav-item {
  flex: 1;
  border: none;
  background: transparent;
  border-radius: 14px;
  padding: 10px 0;
  font-size: 24px;
  opacity: 0.65;
  color: var(--text);
  cursor: pointer;
}

.nav-item.active {
  background: var(--primary-soft);
  opacity: 1;
}

@media (max-width: 400px) {
  .meal-card {
    flex-direction: column;
  }

  .meal-image {
    width: 100%;
    min-width: 100%;
    height: 120px;
  }

  .meal-list {
    grid-template-columns: 1fr;
  }
}
