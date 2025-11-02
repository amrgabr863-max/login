
let currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (currentUser) {
  document.getElementById("welcomeMsg").textContent =
    `Welcome, ${currentUser.name}`;
} else{
   window.location.href = "index.html";
}


 



document.getElementById("logoutBtn").addEventListener("click", function () {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html"});