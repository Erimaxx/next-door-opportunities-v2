
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
  onAuthStateChanged,
  updateProfile
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

// FIREBASE CONFIGURATION

const firebaseConfig = {
  apiKey: "AIzaSyDKry5ngdmCw5ICEGDSq6e9dwbJUD9nr08",
  authDomain: "next-door-opportunities-a65f5.firebaseapp.com",
  projectId: "next-door-opportunities-a65f5",
  storageBucket: "next-door-opportunities-a65f5.firebasestorage.app",
  messagingSenderId: "289237564438",
  appId: "1:289237564438:web:ccef14ca7c16d9acda4937"
};

// INITIALIZE FIREBASE

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// OPPORTUNITY DATA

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

// WEBSITE ELEMENTS

const opportunityList = document.getElementById("opportunityList");
const searchInput = document.getElementById("searchInput");
const categoryButtons = document.querySelectorAll("[data-category]");
const loginBtn = document.getElementById("loginBtn");

// AUTHENTICATION ELEMENTS

const authModal = document.getElementById("authModal");
const authTitle = document.getElementById("authTitle");
const authSubtitle = document.getElementById("authSubtitle");
const authForm = document.getElementById("authForm");
const fullName = document.getElementById("fullName");
const email = document.getElementById("authEmail");
const password = document.getElementById("authPassword");
const userRole = document.getElementById("userRole");
const authSubmit = document.getElementById("authSubmit");
const switchAuth = document.getElementById("switchAuth");
const switchText = document.getElementById("switchText");
const authMessage = document.getElementById("authMessage");
const forgotPassword = document.getElementById("forgotPassword");

let activeCategory = "";
let isRegistering = false;

// SAVE USER PROFILE TO FIRESTORE

async function saveUserProfile(user, name, role) {
  const userRef = doc(db, "users", user.uid);

  const userSnapshot = await getDoc(userRef);

  if (!userSnapshot.exists()) {
    await setDoc(userRef, {
      uid: user.uid,
      fullName: name || user.displayName || "",
      email: user.email,
      role: role,
      accountStatus: role === "provider" ? "pending" : "active",
      createdAt: serverTimestamp()
    });
  }

  return userSnapshot.exists()
    ? userSnapshot.data()
    : {
        uid: user.uid,
        fullName: name || user.displayName || "",
        email: user.email,
        role: role,
        accountStatus: role === "provider" ? "pending" : "active"
      };
}

// DISPLAY OPPORTUNITIES

function displayOpportunities() {
  const searchTerm = searchInput.value.trim().toLowerCase();

  const filtered = opportunities.filter(item => {
    const matchesSearch =
      `${item.title} ${item.description}`
        .toLowerCase()
        .includes(searchTerm);

    const matchesCategory =
      !activeCategory || item.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  opportunityList.replaceChildren();

  if (filtered.length === 0) {
    const message = document.createElement("p");
    message.textContent = "No matching opportunities found.";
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

// CATEGORY FILTERS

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

searchInput.addEventListener("input", displayOpportunities);

// OPEN LOGIN OR LOG OUT

loginBtn.addEventListener("click", async () => {
  if (auth.currentUser) {
    try {
      await signOut(auth);
      alert("You have successfully logged out.");
    } catch (error) {
      alert("Unable to log out. Please try again.");
    }
    return;
  }

  authModal.hidden = false;
  authMessage.textContent = "";
});

// CLOSE LOGIN WINDOW

document.getElementById("closeAuth").addEventListener("click", () => {
  authModal.hidden = true;
  authMessage.textContent = "";
});

authModal.addEventListener("click", event => {
  if (event.target === authModal) {
    authModal.hidden = true;
    authMessage.textContent = "";
  }
});

// SWITCH LOGIN AND REGISTRATION

switchAuth.addEventListener("click", () => {
  isRegistering = !isRegistering;

  authForm.reset();
  authMessage.textContent = "";

  fullName.hidden = !isRegistering;
  fullName.required = isRegistering;

  userRole.hidden = !isRegistering;
  userRole.required = isRegistering;

  password.autocomplete =
    isRegistering ? "new-password" : "current-password";

  authTitle.textContent =
    isRegistering ? "Create your account" : "Welcome back!";

  authSubtitle.textContent =
    isRegistering
      ? "Your next big opportunity starts here."
      : "Log in to continue your journey.";

  authSubmit.textContent =
    isRegistering ? "Create Account" : "Log In";

  forgotPassword.hidden = isRegistering;

  switchText.firstChild.textContent =
    isRegistering
      ? "Already have an account? "
      : "Don't have an account? ";

  switchAuth.textContent =
    isRegistering ? "Log In" : "Sign Up";
});

// FRIENDLY ERROR MESSAGES

function getErrorMessage(error) {
  const messages = {
    "auth/email-already-in-use":
      "This email already has an account. Please log in.",

    "auth/invalid-email":
      "Please enter a valid email address.",

    "auth/weak-password":
      "Your password must contain at least 6 characters.",

    "auth/invalid-credential":
      "Incorrect email or password. Please try again.",

    "auth/user-not-found":
      "No account was found with this email.",

    "auth/wrong-password":
      "Incorrect password. Please try again.",

    "auth/too-many-requests":
      "Too many attempts. Please try again later.",

    "auth/network-request-failed":
      "Network problem. Check your internet connection.",

    "permission-denied":
      "Database permission denied. Please check your Firestore rules."
  };

  return messages[error.code] ||
    error.message ||
    "Something went wrong. Please try again.";
}

// REGISTER AND LOG IN

authForm.addEventListener("submit", async event => {
  event.preventDefault();

  authSubmit.disabled = true;
  authMessage.textContent = "Please wait...";

  try {
    if (isRegistering) {
      const name = fullName.value.trim();
      const role = userRole.value;

      if (!name || !role) {
        throw new Error("Please complete all required fields.");
      }

      const result = await createUserWithEmailAndPassword(
        auth,
        email.value.trim(),
        password.value
      );

      await updateProfile(result.user, {
        displayName: name
      });

      await saveUserProfile(result.user, name, role);

      authModal.hidden = true;
      authForm.reset();

      alert("Welcome to Next Door Opportunities, " + name + "!");

    } else {
      const result = await signInWithEmailAndPassword(
        auth,
        email.value.trim(),
        password.value
      );

      // Your existing account was registered as a Student.
      await saveUserProfile(
        result.user,
        result.user.displayName || "",
        "student"
      );

      authModal.hidden = true;
      authForm.reset();

      alert("Welcome back!");
    }

  } catch (error) {
    authMessage.textContent =
      error.message.startsWith("Please complete")
        ? error.message
        : getErrorMessage(error);

  } finally {
    authSubmit.disabled = false;
  }
});

// PASSWORD RECOVERY

forgotPassword.addEventListener("click", async () => {
  const emailAddress = email.value.trim();

  if (!emailAddress) {
    authMessage.textContent =
      "Enter your email address first.";
    return;
  }

  try {
    await sendPasswordResetEmail(auth, emailAddress);

    authMessage.textContent =
      "Password reset instructions have been sent to your email.";

  } catch (error) {
    authMessage.textContent = getErrorMessage(error);
  }
});

// AUTHENTICATION STATE

onAuthStateChanged(auth, user => {
  if (user) {
    loginBtn.textContent = "Log Out";
    loginBtn.setAttribute("aria-label", "Log out");
  } else {
    loginBtn.textContent = "Log In";
    loginBtn.setAttribute("aria-label", "Log in");
  }
});

// COPYRIGHT YEAR

document.getElementById("year").textContent =
  new Date().getFullYear();

// INITIALIZE WEBSITE

displayOpportunities();
