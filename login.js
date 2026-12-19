const VALID_USER = "Soulii";


const form = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const errorMsg = document.getElementById("errorMsg");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const username = usernameInput.value.trim();
  const password = passwordInput.value;

  
  if (
    (username === VALID_USER && password === "120869") ||
    (username === VALID_USER && password === "126908")
     ){
    sessionStorage.setItem("soulii_auth", "true");
    form.style.transition = "opacity 0.35s ease, transform 0.35s ease";
    form.style.opacity = "0";
    form.style.transform = "scale(0.96)";

    setTimeout(() => {
      window.location.href = "soul.html";
    }, 350);
  } else {
    errorMsg.textContent = "Invalid username or password.";
    form.classList.remove("shake");
    void form.offsetWidth; // restart animation
    form.classList.add("shake");
    passwordInput.value = "";
    passwordInput.focus();
  }
});
