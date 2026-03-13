// ================================
// API CONFIGURATION
// ================================
const apiUrl = "https://sd1wf543zf.execute-api.ap-south-1.amazonaws.com/app2";

// ================================
// PAGE LOAD HANDLER
// ================================
document.addEventListener("DOMContentLoaded", () => {

  const saveBtn = document.getElementById("savestudent");
  const loadBtn = document.getElementById("getstudents");

  if (saveBtn) {
    saveBtn.addEventListener("click", addStudent);
  }

  if (loadBtn) {
    loadBtn.addEventListener("click", fetchStudents);
  }

  // Load dashboard only if elements exist
  if (document.getElementById("totalStudents")) {
    fetchDashboard();
  }
});

// ================================
// ADD STUDENT
// ================================
function addStudent() {

  const studentIdEl = document.getElementById("studentid");
  const nameEl = document.getElementById("name");
  const classEl = document.getElementById("class");
  const ageEl = document.getElementById("age");
  const statusEl = document.getElementById("studentSaved");

  const data = {
    studentid: studentIdEl.value,
    name: nameEl.value,
    class: classEl.value,
    age: ageEl.value
  };

  fetch(apiUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
    .then(res => res.json())
    .then(() => {
      statusEl.innerText = "✅ Student Added Successfully";
    })
    .catch(err => {
      statusEl.innerText = "❌ Error adding student";
      console.error(err);
    });
}

// ================================
// FETCH ALL STUDENTS
// ================================
function fetchStudents() {

  const table = document.getElementById("studentTable");
  if (!table) return;

  table.innerHTML = "Loading...";

  fetch(apiUrl)
    .then(res => res.json())
    .then(data => {

    // 🔥 FIX: parse the body
    const students = JSON.parse(data.body);

    table.innerHTML = "";

    if (students.length === 0) {
        table.innerHTML = "No students found";
        return;
    }

    students.forEach(s => {
        table.innerHTML += `
        <div class="student">
            <strong>${s.name}</strong> (${s.studentid})<br>
            Batch: ${s.class} | Age: ${s.age}
        </div>
        `;
    });
    });
}

// ================================
// DASHBOARD DATA
// ================================
function fetchDashboard() {

  fetch(apiUrl)
    .then(res => res.json())
    .then(data => {

      // 🔥 FIX: API Gateway returns body as string
      const students = JSON.parse(data.body);
      if (!Array.isArray(students)) return;

      const totalStudentsEl = document.getElementById("totalStudents");
      const totalBatchesEl = document.getElementById("totalBatches");
      const batchContainer = document.getElementById("batchContainer");

      totalStudentsEl.innerText = students.length;

      const batches = {};
      students.forEach(s => {
        batches[s.class] = (batches[s.class] || 0) + 1;
      });

      totalBatchesEl.innerText = Object.keys(batches).length;

      batchContainer.innerHTML = "";

      Object.keys(batches).forEach(batch => {
        batchContainer.innerHTML += `
          <div class="batch">
            <h3>${batch}</h3>
            <p>${batches[batch]} Students</p>
          </div>
        `;
      });
    })
    .catch(err => console.error(err));
}
