// =============================
// Elements
// =============================
const loginPage = document.querySelector(".login-page");
const welcomePage = document.querySelector(".welcome-page");
const appPage = document.querySelector(".app");

const loginBtn = document.getElementById("login-btn");
const enterBtn = document.getElementById("enter-btn");

const messagesContainer = document.querySelector(".messages");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

// =============================
// Login Logic
// =============================
loginBtn?.addEventListener("click", () => {
  loginPage.style.display = "none";
  welcomePage.style.display = "flex";

  // Auto-transition after 3s
  setTimeout(() => {
    welcomePage.style.display = "none";
    appPage.style.display = "flex";
  }, 3000);
});

enterBtn?.addEventListener("click", () => {
  welcomePage.style.display = "none";
  appPage.style.display = "flex";
});

// =============================
// Chat Logic
// =============================
function addMessage(content, sender) {
  const message = document.createElement("div");
  message.classList.add("message", sender);
  message.textContent = content;
  messagesContainer.appendChild(message);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Send message
sendBtn?.addEventListener("click", () => {
  const text = userInput.value.trim();
  if (text === "") return;

  // User message
  addMessage(text, "user");
  userInput.value = "";

  // Mock Bot reply
  setTimeout(() => {
    addMessage("📘 AI Buddy: That's an interesting point!", "bot");
  }, 800);
});

// Enter key to send
userInput?.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    sendBtn.click();
  }
});

// =============================
// Upload Button Logic
// =============================
const uploadBtns = document.querySelectorAll(".upload-btn");

uploadBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const type = btn.dataset.type;

    if (type === "pdf") {
      alert("📂 PDF Upload Coming Soon!");
    } else if (type === "json") {
      alert("📂 JSON Upload Coming Soon!");
    } else if (type === "folder") {
      alert("📂 Folder Upload Coming Soon!");
    }
  });
});
