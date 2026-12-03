const form = document.getElementById("loginForm");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (username === "reguser" && password === "reguser") {
    window.location.href = "regcalendar.html";
  } else if (username === "roles" && password === "roles") {
    window.location.href = "rolescalendar.html";
  } else if (username === "club" && password === "club") {
    window.location.href = "clubform.html";
  } else {
    alert("Wrong Password!");
  }
});
