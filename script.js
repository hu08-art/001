// ===== スキル定義（IT／SaaS寄りの文言） =====
const skills = [
  // 営業
  {
    name: "BtoB新規開拓営業（SaaS / IT）",
    level: 90,
    category: "sales",
    categoryLabel: "営業",
  },
  {
    name: "既存深耕・アップセル／クロスセル",
    level: 85,
    category: "sales",
    categoryLabel: "営業",
  },
  {
    name: "パイプライン・案件管理（SFA/CRM）",
    level: 85,
    category: "sales",
    categoryLabel: "営業",
  },
  {
    name: "インサイドセールス運用・仕組み化",
    level: 80,
    category: "sales",
    categoryLabel: "営業",
  },

  // 企画・戦略
  {
    name: "営業KPI設計・ダッシュボード設計",
    level: 85,
    category: "planning",
    categoryLabel: "企画・戦略",
  },
  {
    name: "SaaS事業計画・売上予測（PL視点）",
    level: 80,
    category: "planning",
    categoryLabel: "企画・戦略",
  },
  {
    name: "営業プロセス設計・標準化",
    level: 90,
    category: "planning",
    categoryLabel: "企画・戦略",
  },
  {
    name: "マーケ／CSと連携した施策設計",
    level: 78,
    category: "planning",
    categoryLabel: "企画・戦略",
  },

  // マネジメント
  {
    name: "目標設定・1on1・評価運用",
    level: 80,
    category: "management",
    categoryLabel: "マネジメント",
  },
  {
    name: "チームビルディング・オンボーディング設計",
    level: 78,
    category: "management",
    categoryLabel: "マネジメント",
  },
  {
    name: "プロジェクトマネジメント",
    level: 75,
    category: "management",
    categoryLabel: "マネジメント",
  },

  // その他
  {
    name: "Salesforce / HubSpot などSFA/CRM活用",
    level: 75,
    category: "other",
    categoryLabel: "ツール・その他",
  },
  {
    name: "スプレッドシート・Excel（関数・ピボット）",
    level: 80,
    category: "other",
    categoryLabel: "ツール・その他",
  },
  {
    name: "プレゼンテーション・提案資料作成",
    level: 85,
    category: "other",
    categoryLabel: "ツール・その他",
  },
  {
    name: "英語（TOEIC 730点）",
    level: 60,
    category: "other",
    categoryLabel: "ツール・その他",
  },
];

// ===== スキル描画処理 =====
const skillsContainer = document.getElementById("skillsContainer");
const filterButtons = document.querySelectorAll(".filter-btn");

function renderSkills(filterCategory = "all") {
  skillsContainer.innerHTML = "";

  skills
    .filter((skill) => {
      if (filterCategory === "all") return true;
      return skill.category === filterCategory;
    })
    .forEach((skill) => {
      const card = document.createElement("div");
      card.className = "skill-card";
      card.dataset.category = skill.category;

      card.innerHTML = `
        <div class="skill-header">
          <span class="skill-name">${skill.name}</span>
          <span class="skill-category">${skill.categoryLabel}</span>
        </div>
        <div class="skill-bar-wrapper">
          <div class="skill-bar" data-level="${skill.level}"></div>
        </div>
        <div class="skill-level-label">レベル：${skill.level} / 100</div>
      `;

      skillsContainer.appendChild(card);
    });

  // 描画後にアニメーション用の幅を設定
  requestAnimationFrame(() => {
    document.querySelectorAll(".skill-bar").forEach((bar) => {
      const level = bar.getAttribute("data-level");
      bar.style.width = level + "%";
    });
  });
}

// 初期描画
renderSkills();

// ===== フィルタボタンの処理 =====
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const category = btn.getAttribute("data-category");

    // active クラスの付け替え
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    // 再描画
    renderSkills(category);
  });
});

// ===== ナビゲーションのスムーススクロール =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");
    if (targetId.length <= 1) return;
    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();
    const rect = target.getBoundingClientRect();
    const offset = window.pageYOffset + rect.top - 72; // ヘッダー分少し上に余白

    window.scrollTo({
      top: offset,
      behavior: "smooth",
    });
  });
});
