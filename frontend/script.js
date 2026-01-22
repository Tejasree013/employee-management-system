const API = "/employees";
let editId = null;

/* =====================
   SAVE or UPDATE
===================== */
function saveEmployee() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const role = document.getElementById("role").value;
  const salary = document.getElementById("salary").value;

  if (!name || !email || !role || !salary) {
    alert("Please fill all fields");
    return;
  }

  const emp = { name, email, role, salary };

  // ADD
  if (editId === null) {
    fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(emp)
    })
      .then(() => loadEmployees());
  }
  // UPDATE
  else {
    fetch(`${API}/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(emp)
    })
      .then(() => {
        editId = null;
        document.querySelector(".form button").innerText = "Save Employee";
        loadEmployees();
      });
  }

  clearForm();
}

/* =====================
   LOAD EMPLOYEES
===================== */
function loadEmployees() {
  fetch(API)
    .then(res => res.json())
    .then(data => renderEmployees(data));
}

/* =====================
   DELETE EMPLOYEE
===================== */
function deleteEmployee(id) {
  if (confirm("Are you sure you want to delete this employee?")) {
    fetch(`${API}/${id}`, { method: "DELETE" })
      .then(() => loadEmployees());
  }
}

/* =====================
   EDIT EMPLOYEE
===================== */
function editEmployee(emp) {
  document.getElementById("name").value = emp.name;
  document.getElementById("email").value = emp.email;
  document.getElementById("role").value = emp.role;
  document.getElementById("salary").value = emp.salary;

  editId = emp.id;
  document.querySelector(".form button").innerText = "Update Employee";
}

/* =====================
   SEARCH EMPLOYEE
===================== */
function searchEmployee() {
  const key = document.getElementById("search").value.toLowerCase();

  fetch(API)
    .then(res => res.json())
    .then(data => {
      const filtered = data.filter(e =>
        e.name.toLowerCase().includes(key) ||
        e.email.toLowerCase().includes(key) ||
        e.role.toLowerCase().includes(key)
      );
      renderEmployees(filtered);
    });
}

/* =====================
   RENDER EMPLOYEE CARDS
===================== */
function renderEmployees(data) {
  const list = document.getElementById("list");
  list.innerHTML = "";

  if (data.length === 0) {
    list.innerHTML = "<li style='color:white'>No employees found</li>";
    return;
  }

  data.forEach(e => {
    list.innerHTML += `
      <li class="card">
        <h3>${e.name}</h3>
        <p><i class="fa-solid fa-briefcase"></i> ${e.role}</p>
        <p><i class="fa-solid fa-envelope"></i> ${e.email}</p>
        <p><i class="fa-solid fa-indian-rupee-sign"></i> ${e.salary}</p>

        <div class="actions">
          <button class="edit-btn" onclick='editEmployee(${JSON.stringify(e)})'>
            <i class="fa-solid fa-pen"></i> Edit
          </button>
          <button class="delete-btn" onclick='deleteEmployee(${e.id})'>
            <i class="fa-solid fa-trash"></i> Delete
          </button>
        </div>
      </li>
    `;
  });
}

/* =====================
   CLEAR FORM
===================== */
function clearForm() {
  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("role").value = "";
  document.getElementById("salary").value = "";
}

/* =====================
   INITIAL LOAD
===================== */
loadEmployees();
