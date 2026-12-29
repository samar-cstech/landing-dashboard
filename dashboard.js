const signups = JSON.parse(localStorage.getItem("flowday-signups") || "[]");

document.getElementById("total-signups").textContent = signups.length;

const list = document.getElementById("signup-list");
signups.forEach(function (email) {
  const item = document.createElement("li");
  item.textContent = email;
  list.appendChild(item);
  const percent = Math.min(signups.length * 10, 100);
document.getElementById("signup-bar").style.width = percent + "%";
});


