// Project detail content (strictly matching verified descriptions and links)
const projectData = {
  "alu": {
    title: "4-Bit ALU",
    type: "DIGITAL DESIGN · FPGA",
    description:
      "A compact arithmetic logic unit project exploring arithmetic and logic operations through modular Verilog design and FPGA workflow.",
    highlights: [
      "Implements 4-bit arithmetic and logic operations",
      "Built using modular Verilog HDL design",
      "Follows an FPGA workflow using Vivado"
    ],
    tags: ["Verilog", "ALU", "Vivado"],
    repo: "https://github.com/Samyak0039/4-Bit-ALU"
  },
  "freq-divider": {
    title: "Programmable Frequency Divider",
    type: "RTL · DIGITAL DESIGN",
    description:
      "A Verilog-based frequency divider with a 4-bit programmable input, synchronous reset, and a divided output signal.",
    highlights: [
      "4-bit programmable input to configure division ratio",
      "Includes synchronous reset behavior",
      "Generates a divided output signal verified via simulation"
    ],
    tags: ["Verilog", "RTL", "Simulation"],
    repo: "https://github.com/Samyak0039/Programmable-Frequency-Divider"
  },
  "fpga-clock": {
    title: "FPGA Digital Clock",
    type: "FPGA · VERILOG HDL",
    description:
      "A modular digital clock implemented in Verilog HDL for a Xilinx Artix-7 FPGA, with separate clock-divider and time-counter modules.",
    highlights: [
      "Modular architecture separating clock-divider and time-counter modules",
      "Implemented in Verilog HDL for a Xilinx Artix-7 FPGA",
      "Developed with Vivado and ILA"
    ],
    tags: ["Verilog", "Vivado", "Artix-7", "ILA"],
    repo: "https://github.com/Samyak0039/FPGA-Digital-Clock"
  },
  "fifo": {
    title: "Synchronous FIFO",
    type: "RTL · DIGITAL DESIGN",
    description:
      "An 8-bit wide, 16-depth synchronous FIFO implemented in Verilog HDL, featuring read/write pointer management, full and empty detection, and overflow/underflow protection.",
    highlights: [
      "8-bit data width with 16-entry depth",
      "Read and write pointer management",
      "Full/empty detection with overflow and underflow protection"
    ],
    tags: ["Verilog", "FIFO", "Vivado", "Verification"],
    repo: "https://github.com/Samyak0039/Synchronous-FIFO"
  },
  "mini-cpu": {
    title: "8-Bit Mini CPU",
    type: "PROCESSOR ARCHITECTURE · RTL DESIGN",
    description:
      "Designed and implemented an 8-bit processor with a custom instruction set and datapath using Verilog HDL. The project includes ALU operations, accumulator-based processing, program counter, instruction execution and control flow.",
    highlights: [
      "Custom instruction set and 8-bit processor datapath in Verilog HDL",
      "Includes ALU operations and accumulator-based processing",
      "Implements program counter, instruction execution, and control flow"
    ],
    tags: ["Verilog HDL", "8-Bit Processor", "Custom ISA", "Datapath", "ALU", "Control Flow"],
    repo: "https://github.com/Samyak0039/8-bit-Mini-CPU"
  }
};

// Mobile Navigation Toggle
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

// Active Navigation Highlight on Scroll
const sections = document.querySelectorAll("main section[id]");
const navAnchors = document.querySelectorAll(".nav-links a[href^='#']:not(.nav-cta)");

if ("IntersectionObserver" in window && sections.length && navAnchors.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navAnchors.forEach((anchor) => {
          anchor.classList.toggle("active", anchor.getAttribute("href") === `#${id}`);
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}

// Project Category Filtering
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const selected = btn.dataset.filter;

    filterButtons.forEach((button) => {
      const isActive = button === btn;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-selected", String(isActive));
    });

    projectCards.forEach((card) => {
      const matches = selected === "all" || card.dataset.category === selected;
      card.classList.toggle("is-hidden", !matches);
    });
  });
});

// Interactive Project Detail Modal
const modalOverlay = document.getElementById("project-modal");
const modalTitle = document.getElementById("modal-title");
const modalWindowTitle = document.getElementById("modal-window-title");
const modalType = document.getElementById("modal-type");
const modalDescription = document.getElementById("modal-description");
const modalHighlights = document.getElementById("modal-highlights");
const modalTags = document.getElementById("modal-tags");
const modalRepoLink = document.getElementById("modal-repo-link");
const modalClose = document.getElementById("modal-close");
const modalDismiss = document.getElementById("modal-dismiss");

let lastFocusedCard = null;

function openProjectModal(projectId, triggerEl) {
  const data = projectData[projectId];
  if (!data || !modalOverlay) return;

  lastFocusedCard = triggerEl || null;
  modalTitle.textContent = data.title;
  modalWindowTitle.textContent = data.title;
  modalType.textContent = data.type;
  modalDescription.textContent = data.description;
  modalRepoLink.href = data.repo;

  modalHighlights.innerHTML = "";
  data.highlights.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    modalHighlights.appendChild(li);
  });

  modalTags.innerHTML = "";
  data.tags.forEach((tag) => {
    const span = document.createElement("span");
    span.textContent = tag;
    modalTags.appendChild(span);
  });

  modalOverlay.hidden = false;
  document.body.style.overflow = "hidden";
  modalClose.focus();
}

function closeProjectModal() {
  if (!modalOverlay || modalOverlay.hidden) return;
  modalOverlay.hidden = true;
  document.body.style.overflow = "";
  if (lastFocusedCard) {
    lastFocusedCard.focus();
    lastFocusedCard = null;
  }
}

projectCards.forEach((card) => {
  card.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.stopPropagation();
    });
  });

  card.addEventListener("click", (event) => {
    if (event.target.closest("a")) return;
    openProjectModal(card.dataset.projectId, card);
  });

  card.addEventListener("keydown", (event) => {
    if (event.target.closest("a")) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProjectModal(card.dataset.projectId, card);
    }
  });
});

if (modalClose) modalClose.addEventListener("click", closeProjectModal);
if (modalDismiss) modalDismiss.addEventListener("click", closeProjectModal);

if (modalOverlay) {
  modalOverlay.addEventListener("click", (event) => {
    if (event.target === modalOverlay) closeProjectModal();
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeProjectModal();
});

// Dynamic Copyright Year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}
