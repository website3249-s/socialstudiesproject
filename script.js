const form = document.getElementById("decisionForm");
const input = document.getElementById("state");
const list = document.getElementById("hallList");

let states = JSON.parse(localStorage.getItem("globalHall")) || [];

function render() {
  list.innerHTML = "";
  states.forEach(s => {
    const li = document.createElement("li");
    li.textContent = "🏛️ " + s;
    list.appendChild(li);
  });
}

form.addEventListener("submit", e => {
  e.preventDefault();
  const value = input.value.trim();
  if (value && !states.includes(value)) {
    states.push(value);
    localStorage.setItem("globalHall", JSON.stringify(states));
    render();
  }
  input.value = "";
});

function goTo(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

render();
