const loginForm = document.getElementById("loginForm");

loginForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const accessId = document.getElementById("accessId").value;
  const password = document.getElementById("password").value;

  const correctId = "SANTOS001";
  const correctPassword = "dice2027";


  if (!accessId || !password ) return;

  if (accessId === correctId && password === correctPassword) {
    window.location.href = "home.html";
  } else {
    document.getElementById("errsms").textContent = "Wrong Access ID or Password";

  }
  
  
});