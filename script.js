const opportunities = [
  {
    title: "Scholarships",
    category: "scholarships",
    description: "Discover opportunities to fund your education.",
    icon: "🎓"
  },
  {
    title: "Grants & Fellowships",
    category: "grants",
    description: "Find funding and professional development opportunities.",
    icon: "💰"
  },
  {
    title: "Internships",
    category: "internships",
    description: "Gain practical experience and launch your career.",
    icon: "💼"
  },
  {
    title: "Remote Jobs",
    category: "jobs",
    description: "Build a career without geographical limitations.",
    icon: "🌍"
  },
  {
    title: "Learning Opportunities",
    category: "learning",
    description: "Develop skills that prepare you for the future.",
    icon: "📚"
  },
  {
    title: "Community",
    category: "community",
    description: "Connect, collaborate and grow with others.",
    icon: "🤝"
  }
];

const opportunityList = document.getElementById(
  "opportunityList"
);

const searchInput = document.getElementById(
  "searchInput"
);

const categoryButtons = document.querySelectorAll(
  "[data-category]"
);

const loginBtn = document.getElementById("loginBtn");

let activeCategory = "";

function displayOpportunities() {

  const searchTerm = searchInput.value
    .trim()
    .toLowerCase();

  const filtered = opportunities.filter(item => {

    const matchesSearch =
      `${item.title} ${item.description}`
        .toLowerCase()
        .includes(searchTerm);

    const matchesCategory =
      !activeCategory ||
      item.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  opportunityList.replaceChildren();

  if (filtered.length === 0) {
    const message = document.createElement("p");

    message.textContent =
      "No matching opportunities found.";

    opportunityList.appendChild(message);
    return;
  }

  filtered.forEach(item => {

    const card = document.createElement("article");

    card.className = "opportunity-card";

    const icon = document.createElement("div");
    icon.className = "card-icon";
    icon.textContent = item.icon;

    const title = document.createElement("h3");
    title.textContent = item.title;

    const description = document.createElement("p");
    description.textContent = item.description;

    card.append(icon, title, description);

    opportunityList.appendChild(card);
  });
}

categoryButtons.forEach(button => {

  button.addEventListener("click", () => {

    const category = button.dataset.category;

    activeCategory =
      activeCategory === category ? "" : category;

    categoryButtons.forEach(btn => {
      btn.classList.toggle(
        "active",
        btn.dataset.category === activeCategory
      );
    });

    displayOpportunities();
  });
});

searchInput.addEventListener(
  "input",
  displayOpportunities
);
const authModal = document.getElementById("authModal");
const authTitle = document.getElementById("authTitle");
const authSubtitle = document.getElementById("authSubtitle");
const authForm = document.getElementById("authForm");
const fullName = document.getElementById("fullName");
const userRole = document.getElementById("userRole");
const password = document.getElementById("authPassword");
const authSubmit = document.getElementById("authSubmit");
const switchAuth = document.getElementById("switchAuth");
const switchText = document.getElementById("switchText");
const authMessage = document.getElementById("authMessage");

let isRegistering = false;

loginBtn.addEventListener("click", () => {
  authModal.hidden = false;
});

document.getElementById("closeAuth")
  .addEventListener("click", () => {
    authModal.hidden = true;
  });

authModal.addEventListener("click", event => {
  if (event.target === authModal) {
    authModal.hidden = true;
  }
});

switchAuth.addEventListener("click", () => {

  isRegistering = !isRegistering;

  authForm.reset();
  authMessage.textContent = "";

  fullName.hidden = !isRegistering;
  fullName.required = isRegistering;

  userRole.hidden = !isRegistering;
  userRole.required = isRegistering;

  password.autocomplete = isRegistering
    ? "new-password"
    : "current-password";

  authTitle.textContent = isRegistering
    ? "Create your account"
    : "Welcome back!";

  authSubtitle.textContent = isRegistering
    ? "Your next big opportunity starts here."
    : "Log in to continue your journey.";

  authSubmit.textContent = isRegistering
    ? "Create Account"
    : "Log In";

  document.getElementById("forgotPassword").hidden =
    isRegistering;

  switchText.firstChild.textContent = isRegistering
    ? "Already have an account? "
    : "Don't have an account? ";

  switchAuth.textContent = isRegistering
    ? "Log In"
    : "Sign Up";
});

authForm.addEventListener("submit", event => {
  event.preventDefault();

  authMessage.textContent =
    "Firebase authentication will be connected next.";
});

document.getElementById("forgotPassword")
  .addEventListener("click", () => {
    authMessage.textContent =
      "Password recovery will be available after Firebase setup.";
  });

document.getElementById("year").textContent =
  new Date().getFullYear();

displayOpportunities();
