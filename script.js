const revealNodes = document.querySelectorAll(".reveal");
const heroSection = document.querySelector(".hero-section");
const sectionNodes = document.querySelectorAll("[data-section]");
const progressDots = document.querySelectorAll(".progress-dot");
const viewRows = document.querySelectorAll(".view-card-row");
const viewCards = document.querySelectorAll(".view-card");
const modal = document.getElementById("character-modal");
const modalImage = document.getElementById("modal-image");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const modalKicker = document.getElementById("modal-kicker");
const closeTriggers = document.querySelectorAll("[data-close-modal]");

const modalContent = {
  "flat-back": {
    kicker: "Plane View",
    title: "BACK",
    description: "平面背视图用于确认角色背部轮廓、围巾结点位置与整体剪影识别度。",
    image: "./assets/images/bear-flat-back.png",
    alt: "贝贝熊平面背视图"
  },
  "flat-front": {
    kicker: "Plane View",
    title: "FRONT",
    description: "平面正视图集中呈现贝贝熊的五官比例、围巾形态与标准正面形象。",
    image: "./assets/images/bear-flat-front.png",
    alt: "贝贝熊平面正视图"
  },
  "flat-side": {
    kicker: "Plane View",
    title: "SIDE",
    description: "平面侧视图用于确认头身关系、鼻部外轮廓和侧向姿态的识别特征。",
    image: "./assets/images/bear-flat-side.png",
    alt: "贝贝熊平面侧视图"
  },
  "render-back": {
    kicker: "3D View",
    title: "BACK",
    description: "三维背视图进一步验证体块关系、背部圆润度以及角色转身时的完整表现。",
    image: "./assets/images/bear-back.png",
    alt: "贝贝熊三维背视图"
  },
  "render-front": {
    kicker: "3D View",
    title: "FRONT",
    description: "三维正视图展示了角色立体渲染后的主视觉状态，是品牌露出时的核心参考形象。",
    image: "./assets/images/bear-front.png",
    alt: "贝贝熊三维正视图"
  },
  "render-side": {
    kicker: "3D View",
    title: "SIDE",
    description: "三维侧视图用于检查角色在动态场景中的空间感、厚度变化和侧面识别度。",
    image: "./assets/images/bear-side.png",
    alt: "贝贝熊三维侧视图"
  }
};

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  },
  {
    threshold: 0.16,
    rootMargin: "0px 0px -10% 0px"
  }
);

revealNodes.forEach((node) => revealObserver.observe(node));

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      progressDots.forEach((dot) => {
        dot.classList.toggle("is-active", dot.dataset.target === entry.target.dataset.section);
      });
    });
  },
  {
    threshold: 0.45
  }
);

sectionNodes.forEach((section) => sectionObserver.observe(section));

const updateHeroParallax = () => {
  if (!heroSection) {
    return;
  }

  const rect = heroSection.getBoundingClientRect();
  const viewportHeight = window.innerHeight;
  const progress = Math.min(Math.max((viewportHeight - rect.top) / (rect.height + viewportHeight), 0), 1);
  heroSection.style.setProperty("--hero-progress", progress.toFixed(3));
};

updateHeroParallax();
window.addEventListener("scroll", updateHeroParallax, { passive: true });
window.addEventListener("resize", updateHeroParallax);

window.addEventListener("pointermove", (event) => {
  if (!heroSection) {
    return;
  }

  const offsetX = ((event.clientX / window.innerWidth) - 0.5) * 2;
  heroSection.style.setProperty("--pointer-x", offsetX.toFixed(3));
});

viewRows.forEach((row) => {
  const cards = row.querySelectorAll(".view-card");

  const setActive = (activeCard) => {
    cards.forEach((card) => {
      card.classList.toggle("is-active", card === activeCard);
    });
  };

  cards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      row.classList.add("is-dimmed");
      setActive(card);
    });

    card.addEventListener("mouseleave", () => {
      row.classList.remove("is-dimmed");
      cards.forEach((item) => item.classList.remove("is-active"));
    });

    card.addEventListener("focus", () => {
      row.classList.add("is-dimmed");
      setActive(card);
    });

    card.addEventListener("blur", () => {
      row.classList.remove("is-dimmed");
      cards.forEach((item) => item.classList.remove("is-active"));
    });
  });
});

const openModal = (key) => {
  const content = modalContent[key];
  if (!content) {
    return;
  }

  modalImage.src = content.image;
  modalImage.alt = content.alt;
  modalKicker.textContent = content.kicker;
  modalTitle.textContent = content.title;
  modalDescription.textContent = content.description;
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
};

const closeModal = () => {
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
};

viewCards.forEach((card) => {
  card.addEventListener("click", () => {
    openModal(card.dataset.openModal);
  });
});

closeTriggers.forEach((trigger) => {
  trigger.addEventListener("click", closeModal);
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
});
