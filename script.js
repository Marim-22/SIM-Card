let sims = JSON.parse(localStorage.getItem("sims")) || [];

let currentCompany = "all";

function saveData() {
  localStorage.setItem("sims", JSON.stringify(sims));
}

function addSim() {
  const serial = document.getElementById("serial").value.trim();
  const number = document.getElementById("number").value.trim();
  const company = document.getElementById("company").value;

  if (!serial || !number) {
    alert("Please fill all fields");
    return;
  }

  sims.push({
    company,
    serial,
    number,
    u1: 0,
    u2: 0,
    u3: 0,
    u4: 0,
  });

  saveData();

  document.getElementById("serial").value = "";
  document.getElementById("number").value = "";

  render();
}

function deleteSim(index) {
  if (confirm("Delete this SIM ?")) {
    sims.splice(index, 1);

    saveData();
    render();
  }
}

function updateUsage(index, field, value) {
  sims[index][field] = Number(value);

  saveData();
  render();
}

function renderStats() {
  let totalUsage = 0;

  sims.forEach((sim) => {
    totalUsage +=
      Number(sim.u1) +
      Number(sim.u2) +
      Number(sim.u3) +
      Number(sim.u4);
  });

  document.getElementById("totalSims").textContent = sims.length;
  document.getElementById("totalUsage").textContent = totalUsage;
}

function filterCompany(company, event) {
  currentCompany = company;

  document.querySelectorAll(".tab").forEach((btn) => {
    btn.classList.remove("active");
  });

  event.target.classList.add("active");

  render();
}

function render() {
  const table = document.getElementById("tableBody");

  const search = document
    .getElementById("search")
    .value
    .toLowerCase()
    .trim();

  table.innerHTML = "";

  sims.forEach((sim, index) => {

    if (
      currentCompany !== "all" &&
      sim.company !== currentCompany
    ) {
      return;
    }

    if (
      !String(sim.number).toLowerCase().includes(search) &&
      !String(sim.serial).toLowerCase().includes(search) &&
      !String(sim.company).toLowerCase().includes(search)
    ) {
      return;
    }

    const total =
      Number(sim.u1) +
      Number(sim.u2) +
      Number(sim.u3) +
      Number(sim.u4);

    let className = "";

    if (sim.company === "Vodafone") {
      className = "vodafone";
    }

    if (sim.company === "Orange") {
      className = "orange";
    }

    if (sim.company === "Vodafone / Rafeeq") {
      className = "rafeeq";
    }

    table.innerHTML += `
      <tr class="${className}">
      
        <td>${sim.company}</td>
        
        <td>${sim.serial}</td>
        
        <td>${sim.number}</td>

        <td>
          <input
            type="number"
            value="${sim.u1}"
            onchange="updateUsage(${index},'u1',this.value)"
          >
        </td>

        <td>
          <input
            type="number"
            value="${sim.u2}"
            onchange="updateUsage(${index},'u2',this.value)"
          >
        </td>

        <td>
          <input
            type="number"
            value="${sim.u3}"
            onchange="updateUsage(${index},'u3',this.value)"
          >
        </td>

        <td>
          <input
            type="number"
            value="${sim.u4}"
            onchange="updateUsage(${index},'u4',this.value)"
          >
        </td>

        <td class="total">
          ${total}
        </td>

        <td>
          <button
            class="deleteBtn"
            onclick="deleteSim(${index})"
          >
            Delete
          </button>
        </td>

      </tr>
    `;
  });

  renderStats();
}

document
  .getElementById("search")
  .addEventListener("input", render);

render();