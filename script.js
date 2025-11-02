const loginForm = document.querySelector("#login-form");
const signupForm = document.querySelector("#signup-form");
const goSignup = document.querySelector("#go-signup");
const goLogin = document.querySelector("#go-login");

let users = JSON.parse(localStorage.getItem("users") || "[]");
let currentUser = null;

// Alternar telas
goSignup.onclick = (e) => {
  e.preventDefault();
  loginForm.classList.add("hidden");
  signupForm.classList.remove("hidden");
};

goLogin.onclick = (e) => {
  e.preventDefault();
  signupForm.classList.add("hidden");
  loginForm.classList.remove("hidden");
};

// Cadastro
signupForm.onsubmit = async (e) => {
  e.preventDefault();
  const username = document.querySelector("#signup-user").value.trim();
  const email = document.querySelector("#signup-email").value.trim();
  const password = document.querySelector("#signup-pass").value;
  const avatarFile = document.querySelector("#signup-avatar").files[0];

  let avatar = "";
  if (avatarFile) avatar = await toBase64(avatarFile);

  if (users.some(u => u.username === username || u.email === email)) {
    alert("Usuário ou email já existe!");
    return;
  }

  const user = { id: Date.now(), username, email, password, avatar };
  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));
  alert("Conta criada com sucesso!");
  signupForm.reset();
  signupForm.classList.add("hidden");
  loginForm.classList.remove("hidden");
};

// Login
loginForm.onsubmit = (e) => {
  e.preventDefault();
  const userInput = document.querySelector("#login-user").value.trim();
  const passInput = document.querySelector("#login-pass").value;

  const found = users.find(
    u => (u.username === userInput || u.email === userInput) && u.password === passInput
  );

  if (!found) return alert("Usuário ou senha incorretos!");
  currentUser = found;
  localStorage.setItem("currentUser", JSON.stringify(found));
  alert("Login realizado!");
  window.location = "perfil.html"; // próxima etapa
};

function toBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}