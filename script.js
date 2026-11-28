const STORAGE_KEY = "admitschool_state_v1";

const DEFAULT_DATA = {
  currentUser: { name: "Admin Officer", email: "admin@admitschool.edu", role: "Admin" },
  applicants: [
    {
      id: 1,
      name: "Aarav Sharma",
      email: "aarav@email.com",
      phone: "+91 9876543210",
      dob: "2010-05-15",
      gender: "Male",
      address: "123, Civil Lines, Bhopal",
      parent_name: "Mr. Rajesh Sharma",
      parent_phone: "+91 9876543211"
    },
    {
      id: 2,
      name: "Priya Patel",
      email: "priya@email.com",
      phone: "+91 9876543212",
      dob: "2009-08-20",
      gender: "Female",
      address: "456, Arera Colony, Bhopal",
      parent_name: "Mrs. Sunita Patel",
      parent_phone: "+91 9876543213"
    },
    {
      id: 3,
      name: "Kabir Verma",
      email: "kabir@email.com",
      phone: "+91 9876543214",
      dob: "2009-11-04",
      gender: "Male",
      address: "78, MP Nagar, Bhopal",
      parent_name: "Mr. Anil Verma",
      parent_phone: "+91 9876543215"
    }
  ],
  applications: [
    {
      id: 101,
      applicant_id: 1,
      course: "11th Science",
      prev_school: "St. Xavier's High School",
      prev_board: "CBSE",
      academic_score: 92,
      entrance_score: 88,
      status: "Admitted",
      submitted_date: "2026-06-01",
      comments: "Strong STEM academic background and entrance rank."
    },
    {
      id: 102,
      applicant_id: 2,
      course: "11th Commerce",
      prev_school: "Carmel Convent School",
      prev_board: "ICSE",
      academic_score: 89,
      entrance_score: 84,
      status: "Merit List",
      submitted_date: "2026-06-03",
      comments: "All certificates verified."
    },
    {
      id: 103,
      applicant_id: 3,
      course: "Class 1 - 10 (CBSE)",
      prev_school: "Delhi Public School",
      prev_board: "CBSE",
      academic_score: 78,
      entrance_score: 74,
      status: "Under Review",
      submitted_date: "2026-06-05",
      comments: "Awaiting Transfer Certificate verification."
    }
  ],
  documents: [
    { id: 1, applicant_id: 1, doc_type: "Previous Marksheet", file_name: "aarav_marksheet.pdf", upload_date: "2026-06-01", status: "Verified" },
    { id: 2, applicant_id: 2, doc_type: "Birth Certificate", file_name: "priya_birth_cert.pdf", upload_date: "2026-06-03", status: "Verified" },
    { id: 3, applicant_id: 3, doc_type: "Transfer Certificate", file_name: "kabir_tc.jpg", upload_date: "2026-06-05", status: "Pending" }
  ],
  examScores: [
    { id: 1, applicant_id: 1, subject: "Science & Analytical Reasoning", score: 88, exam_date: "2026-06-10" },
    { id: 2, applicant_id: 2, subject: "English & Commerce Fundamentals", score: 84, exam_date: "2026-06-10" },
    { id: 3, applicant_id: 3, subject: "General Aptitude & Mathematics", score: 74, exam_date: "2026-06-11" }
  ],
  meritList: [],
  fees: [
    { id: 5001, applicant_id: 1, fee_type: "Admission & Registration Fee", amount: 5000, paid_date: "2026-06-14", status: "Paid" }
  ]
};

let state = loadState();

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : structuredClone(DEFAULT_DATA);
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}

function getApplicant(id) {
  return state.applicants.find(a => a.id === Number(id));
}

function statusBadge(status) {
  const map = {
    "Submitted": "badge-purple",
    "Under Review": "badge-warning",
    "Shortlisted": "badge-info",
    "Merit List": "badge-info",
    "Admitted": "badge-success",
    "Rejected": "badge-danger",
    "Verified": "badge-success",
    "Pending": "badge-warning",
    "Paid": "badge-success"
  };
  return `<span class="badge ${map[status] || "badge-purple"}">${status}</span>`;
}

/* Navigation & Mobile Menu */
function navigateTo(sectionId) {
  document.querySelectorAll(".page-section").forEach(sec => sec.classList.remove("active"));
  document.querySelectorAll(".nav-item").forEach(link => link.classList.remove("active"));

  const targetSec = document.getElementById(sectionId);
  const targetNav = document.querySelector(`.nav-item[data-section="${sectionId}"]`);
  if (targetSec) targetSec.classList.add("active");
  if (targetNav) {
    targetNav.classList.add("active");
    document.getElementById("page-title").textContent = targetNav.textContent.trim();
  }
  document.getElementById("sidebar").classList.remove("open");
  renderAll();
}

document.querySelectorAll(".nav-item").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    navigateTo(link.dataset.section);
  });
});

document.getElementById("menu-toggle").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});

/* Dark Mode & Reset */
document.getElementById("dark-mode-toggle").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const icon = document.querySelector("#dark-mode-toggle i");
  icon.className = document.body.classList.contains("dark-mode") ? "fa-solid fa-sun" : "fa-solid fa-moon";
});

document.getElementById("reset-demo-btn").addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  state = structuredClone(DEFAULT_DATA);
  saveState();
  renderAll();
  showToast("Demo data restored to defaults.");
});

/* Auth Modal */
const authModal = document.getElementById("auth-modal");
document.getElementById("open-auth-btn").addEventListener("click", () => authModal.classList.remove("hidden"));
document.getElementById("close-auth-btn").addEventListener("click", () => authModal.classList.add("hidden"));

document.querySelectorAll("[data-auth-tab]").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-auth-tab]").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const isLogin = btn.dataset.authTab === "login";
    document.getElementById("login-form").classList.toggle("hidden", !isLogin);
    document.getElementById("signup-form").classList.toggle("hidden", isLogin);
  });
});

document.getElementById("login-form").addEventListener("submit", e => {
  e.preventDefault();
  const email = document.getElementById("login-email").value;
  const role = document.getElementById("login-role").value;
  state.currentUser = { name: email.split("@")[0].toUpperCase(), email, role };
  saveState();
  renderUserBadge();
  authModal.classList.add("hidden");
  showToast(`Signed in as ${role}`);
});

document.getElementById("signup-form").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("signup-name").value;
  const email = document.getElementById("signup-email").value;
  const role = document.getElementById("signup-role").value;
  state.currentUser = { name, email, role };
  saveState();
  renderUserBadge();
  authModal.classList.add("hidden");
  showToast(`Account created for ${name} (${role})`);
});

function renderUserBadge() {
  document.getElementById("current-user-name").textContent = state.currentUser.name;
  document.getElementById("current-user-role").textContent = state.currentUser.role;
}

/* Populate Dropdowns */
function populateSelects() {
  const applicantOptions = state.applicants
    .map(a => `<option value="${a.id}">#${a.id} - ${a.name} (${a.phone})</option>`)
    .join("");

  ["app-applicant-select", "doc-applicant-select", "exam-applicant-select", "fee-applicant-select"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = applicantOptions;
  });

  const appOptions = state.applications
    .map(app => {
      const student = getApplicant(app.applicant_id);
      return `<option value="${app.id}">App #${app.id} - ${student ? student.name : "Unknown"} (${app.course})</option>`;
    })
    .join("");

  ["detail-app-select", "review-app-select"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = appOptions;
  });
}

/* 1. Dashboard */
function renderDashboard() {
  const totalApps = state.applications.length;
  const admitted = state.applications.filter(a => a.status === "Admitted").length;
  const pendingReview = state.applications.filter(a => ["Submitted", "Under Review"].includes(a.status)).length;
  const totalFees = state.fees.reduce((sum, f) => sum + Number(f.amount), 0);

  document.getElementById("dashboard-stats").innerHTML = `
    <div class="stat-card"><div class="stat-icon"><i class="fa-solid fa-users"></i></div><div><h4>Total Applicants</h4><p>${state.applicants.length}</p></div></div>
    <div class="stat-card"><div class="stat-icon"><i class="fa-solid fa-file-lines"></i></div><div><h4>Applications</h4><p>${totalApps}</p></div></div>
    <div class="stat-card"><div class="stat-icon"><i class="fa-solid fa-clock"></i></div><div><h4>Pending Review</h4><p>${pendingReview}</p></div></div>
    <div class="stat-card"><div class="stat-icon"><i class="fa-solid fa-user-graduate"></i></div><div><h4>Admitted Students</h4><p>${admitted}</p></div></div>
    <div class="stat-card"><div class="stat-icon"><i class="fa-solid fa-indian-rupee-sign"></i></div><div><h4>Fees Collected</h4><p>₹${totalFees.toLocaleString("en-IN")}</p></div></div>
  `;

  const statuses = ["Submitted", "Under Review", "Shortlisted", "Merit List", "Admitted", "Rejected"];
  document.getElementById("status-breakdown").innerHTML = statuses.map(st => {
    const count = state.applications.filter(a => a.status === st).length;
    const pct = totalApps ? Math.round((count / totalApps) * 100) : 0;
    return `
      <div>
        <div class="bar-row-top"><span>${st}</span><span>${count} (${pct}%)</span></div>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
      </div>
    `;
  }).join("");

  document.getElementById("recent-apps-body").innerHTML = state.applications.slice(-5).reverse().map(app => {
    const student = getApplicant(app.applicant_id);
    return `
      <tr>
        <td>#${app.id}</td>
        <td>${student ? student.name : "N/A"}</td>
        <td>${app.course}</td>
        <td>${statusBadge(app.status)}</td>
      </tr>
    `;
  }).join("");
}

/* 2. Student Registration */
document.getElementById("student-reg-form").addEventListener("submit", e => {
  e.preventDefault();
  const fd = new FormData(e.target);
  const newId = state.applicants.length ? Math.max(...state.applicants.map(a => a.id)) + 1 : 1;
  state.applicants.push({
    id: newId,
    name: fd.get("name"),
    email: fd.get("email"),
    phone: fd.get("phone"),
    dob: fd.get("dob"),
    gender: fd.get("gender"),
    address: fd.get("address"),
    parent_name: fd.get("parent_name"),
    parent_phone: fd.get("parent_phone")
  });
  saveState();
  e.target.reset();
  showToast(`Student registered with ID #${newId}`);
  navigateTo("apply");
  document.getElementById("app-applicant-select").value = newId;
});

/* 3. Multi-Step Application Form */
function changeStep(stepNum) {
  document.querySelectorAll(".form-step").forEach(el => {
    el.classList.toggle("active", Number(el.dataset.step) === stepNum);
  });
  document.querySelectorAll("#app-stepper .step").forEach(el => {
    el.classList.toggle("active", Number(el.dataset.step) <= stepNum);
  });
}

document.getElementById("multi-step-app-form").addEventListener("submit", e => {
  e.preventDefault();
  const fd = new FormData(e.target);
  const newAppId = state.applications.length ? Math.max(...state.applications.map(a => a.id)) + 1 : 101;
  state.applications.push({
    id: newAppId,
    applicant_id: Number(fd.get("applicant_id")),
    course: fd.get("course"),
    prev_school: fd.get("prev_school"),
    prev_board: fd.get("prev_board"),
    academic_score: Number(fd.get("academic_score")),
    entrance_score: 0,
    status: "Submitted",
    submitted_date: new Date().toISOString().slice(0, 10),
    comments: "Application submitted online."
  });
  saveState();
  e.target.reset();
  changeStep(1);
  showToast(`Application #${newAppId} submitted successfully!`);
  navigateTo("applications");
});

/* 4. Application Listing & Filters */
function renderApplicationsTable() {
  const q = document.getElementById("filter-search").value.toLowerCase();
  const st = document.getElementById("filter-status").value;
  const course = document.getElementById("filter-course").value;
  const date = document.getElementById("filter-date").value;

  const filtered = state.applications.filter(app => {
    const student = getApplicant(app.applicant_id);
    const nameMatch = student && student.name.toLowerCase().includes(q);
    const idMatch = String(app.id).includes(q);
    return (nameMatch || idMatch) &&
      (!st || app.status === st) &&
      (!course || app.course === course) &&
      (!date || app.submitted_date === date);
  });

  document.getElementById("applications-table-body").innerHTML = filtered.map(app => {
    const student = getApplicant(app.applicant_id);
    return `
      <tr>
        <td><strong>#${app.id}</strong></td>
        <td>${student ? student.name : "Unknown"}</td>
        <td>${app.course}</td>
        <td>${app.academic_score}%</td>
        <td>${app.entrance_score || "Pending"}</td>
        <td>${app.submitted_date}</td>
        <td>${statusBadge(app.status)}</td>
        <td>
          <button class="btn btn-sm btn-light" onclick="inspectApplication(${app.id})">View</button>
        </td>
      </tr>
    `;
  }).join("") || `<tr><td colspan="8">No matching applications found.</td></tr>`;
}

["filter-search", "filter-status", "filter-course", "filter-date"].forEach(id => {
  document.getElementById(id).addEventListener("input", renderApplicationsTable);
});

function inspectApplication(appId) {
  navigateTo("application-detail");
  document.getElementById("detail-app-select").value = appId;
  renderApplicationDetail();
}

/* 5. Application Detail */
function renderApplicationDetail() {
  const select = document.getElementById("detail-app-select");
  const appId = Number(select.value || (state.applications[0] && state.applications[0].id));
  const app = state.applications.find(a => a.id === appId);
  const container = document.getElementById("application-detail-content");

  if (!app) {
    container.innerHTML = "<p>No application selected.</p>";
    return;
  }

  const student = getApplicant(app.applicant_id);
  const docs = state.documents.filter(d => d.applicant_id === app.applicant_id);

  container.innerHTML = `
    <div class="grid-2">
      <div class="info-box">
        <h4>Applicant Information</h4>
        <p><strong>Name:</strong> ${student.name}</p>
        <p><strong>Email:</strong> ${student.email} | <strong>Phone:</strong> ${student.phone}</p>
        <p><strong>DOB:</strong> ${student.dob} | <strong>Gender:</strong> ${student.gender}</p>
        <p><strong>Parent:</strong> ${student.parent_name} (${student.parent_phone})</p>
        <p><strong>Address:</strong> ${student.address}</p>
      </div>
      <div class="info-box">
        <h4>Academic &amp; Application Status</h4>
        <p><strong>Application ID:</strong> #${app.id} &nbsp; ${statusBadge(app.status)}</p>
        <p><strong>Course Applied:</strong> ${app.course}</p>
        <p><strong>Previous School:</strong> ${app.prev_school || "N/A"} (${app.prev_board || "Board"})</p>
        <p><strong>Academic Score:</strong> ${app.academic_score}% | <strong>Entrance Score:</strong> ${app.entrance_score || "Not Graded"}</p>
        <p><strong>Reviewer Notes:</strong> ${app.comments || "None"}</p>
      </div>
    </div>
    <h4 class="mt-1">Submitted Documents (${docs.length})</h4>
    <div class="table-wrap mt-1">
      <table>
        <thead><tr><th>Document Type</th><th>File Name</th><th>Upload Date</th><th>Verification</th></tr></thead>
        <tbody>
          ${docs.map(d => `<tr><td>${d.doc_type}</td><td>${d.file_name}</td><td>${d.upload_date}</td><td>${statusBadge(d.status)}</td></tr>`).join("") || `<tr><td colspan="4">No documents uploaded yet.</td></tr>`}
        </tbody>
      </table>
    </div>
  `;
}

document.getElementById("detail-app-select").addEventListener("change", renderApplicationDetail);

/* 6. Document Upload */
document.getElementById("doc-upload-form").addEventListener("submit", e => {
  e.preventDefault();
  const fd = new FormData(e.target);
  const fileInput = document.getElementById("doc-file-input");
  const fileName = fileInput.files[0] ? fileInput.files[0].name : "document_scan.pdf";

  state.documents.push({
    id: Date.now(),
    applicant_id: Number(fd.get("applicant_id")),
    doc_type: fd.get("doc_type"),
    file_name: fileName,
    upload_date: new Date().toISOString().slice(0, 10),
    status: "Pending"
  });
  saveState();
  e.target.reset();
  renderDocumentsTable();
  showToast(`Uploaded ${fileName}`);
});

function verifyDocument(docId) {
  const doc = state.documents.find(d => d.id === docId);
  if (doc) {
    doc.status = doc.status === "Verified" ? "Pending" : "Verified";
    saveState();
    renderDocumentsTable();
    showToast(`Document marked as ${doc.status}`);
  }
}

function renderDocumentsTable() {
  document.getElementById("documents-table-body").innerHTML = state.documents.map(doc => {
    const student = getApplicant(doc.applicant_id);
    return `
      <tr>
        <td>${student ? student.name : "N/A"}</td>
        <td>${doc.doc_type}</td>
        <td>${doc.file_name}</td>
        <td>${statusBadge(doc.status)}</td>
        <td><button class="btn btn-sm btn-light" onclick="verifyDocument(${doc.id})">Toggle Verify</button></td>
      </tr>
    `;
  }).join("");
}

/* 7. Application Review */
document.getElementById("review-form").addEventListener("submit", e => {
  e.preventDefault();
  const fd = new FormData(e.target);
  const app = state.applications.find(a => a.id === Number(fd.get("app_id")));
  if (app) {
    app.status = fd.get("status");
    app.comments = fd.get("comments");
    saveState();
    e.target.reset();
    renderAll();
    showToast(`Application #${app.id} updated to ${app.status} (Email notification simulated)`);
  }
});

function renderReviewTable() {
  document.getElementById("review-table-body").innerHTML = state.applications.map(app => {
    const student = getApplicant(app.applicant_id);
    return `
      <tr>
        <td>#${app.id}</td>
        <td>${student ? student.name : "N/A"}</td>
        <td>${app.course}</td>
        <td>${statusBadge(app.status)}</td>
        <td>${app.comments || "—"}</td>
      </tr>
    `;
  }).join("");
}

/* 8. Entrance Exam Scores */
document.getElementById("exam-form").addEventListener("submit", e => {
  e.preventDefault();
  const fd = new FormData(e.target);
  const applicantId = Number(fd.get("applicant_id"));
  const score = Number(fd.get("score"));

  state.examScores.push({
    id: Date.now(),
    applicant_id: applicantId,
    subject: fd.get("subject"),
    score,
    exam_date: fd.get("exam_date")
  });

  const app = state.applications.find(a => a.applicant_id === applicantId);
  if (app) app.entrance_score = score;

  saveState();
  e.target.reset();
  renderAll();
  showToast("Entrance exam score recorded.");
});

function renderExamTable() {
  document.getElementById("exam-table-body").innerHTML = state.examScores.map(ex => {
    const student = getApplicant(ex.applicant_id);
    return `
      <tr>
        <td>${student ? student.name : "N/A"}</td>
        <td>${ex.subject}</td>
        <td>${ex.exam_date}</td>
        <td><strong>${ex.score} / 100</strong></td>
      </tr>
    `;
  }).join("");
}

/* 9. Merit List Generation */
function generateMeritList() {
  const courseFilter = document.getElementById("merit-course-filter").value;
  const eligible = state.applications
    .filter(app => app.status !== "Rejected" && (!courseFilter || app.course === courseFilter))
    .map(app => {
      const total = Number(((app.academic_score * 0.5) + ((app.entrance_score || 0) * 0.5)).toFixed(2));
      return { ...app, total_score: total };
    })
    .sort((a, b) => b.total_score - a.total_score);

  state.meritList = eligible.map((item, idx) => {
    const qualified = item.total_score >= 60;
    const origApp = state.applications.find(a => a.id === item.id);
    if (qualified && origApp && ["Submitted", "Under Review", "Shortlisted"].includes(origApp.status)) {
      origApp.status = "Merit List";
    }
    return {
      id: idx + 1,
      applicant_id: item.applicant_id,
      app_id: item.id,
      rank: idx + 1,
      academic_score: item.academic_score,
      entrance_score: item.entrance_score || 0,
      total_score: item.total_score,
      course: item.course,
      status: qualified ? "Selected" : "Below Cutoff"
    };
  });

  saveState();
  renderMeritTable();
  renderDashboard();
  showToast("Merit list generated and ranked.");
}

document.getElementById("generate-merit-btn").addEventListener("click", generateMeritList);
document.getElementById("merit-course-filter").addEventListener("change", generateMeritList);

function renderMeritTable() {
  if (!state.meritList.length) {
    generateMeritList();
    return;
  }
  document.getElementById("merit-table-body").innerHTML = state.meritList.map(m => {
    const student = getApplicant(m.applicant_id);
    return `
      <tr>
        <td><strong>#${m.rank}</strong></td>
        <td>${student ? student.name : "N/A"}</td>
        <td>${m.course}</td>
        <td>${(m.academic_score * 0.5).toFixed(1)}</td>
        <td>${(m.entrance_score * 0.5).toFixed(1)}</td>
        <td><strong>${m.total_score}</strong></td>
        <td>${statusBadge(m.status === "Selected" ? "Merit List" : "Rejected")}</td>
      </tr>
    `;
  }).join("");
}

/* 10. Fee Management & Receipt */
document.getElementById("fee-form").addEventListener("submit", e => {
  e.preventDefault();
  const fd = new FormData(e.target);
  const newReceipt = {
    id: Math.floor(5000 + Math.random() * 4999),
    applicant_id: Number(fd.get("applicant_id")),
    fee_type: fd.get("fee_type"),
    amount: Number(fd.get("amount")),
    paid_date: fd.get("paid_date"),
    status: "Paid"
  };
  state.fees.push(newReceipt);
  saveState();
  renderAll();
  showToast(`Fee receipt #${newReceipt.id} generated.`);
});

function openFeeReceipt(receiptId) {
  const fee = state.fees.find(f => f.id === receiptId);
  const student = getApplicant(fee.applicant_id);
  document.getElementById("preview-title").textContent = `Official Fee Receipt #${fee.id}`;
  document.getElementById("preview-body").innerHTML = `
    <div style="text-align:center; border-bottom:2px solid #8B5CF6; padding-bottom:1rem; margin-bottom:1rem;">
      <h2 style="color:#8B5CF6;">AdmitSchool Educational Institution</h2>
      <p>Official Fee Payment Receipt &bull; Session 2026–2027</p>
    </div>
    <p><strong>Receipt Number:</strong> REC-${fee.id}</p>
    <p><strong>Student Name:</strong> ${student.name}</p>
    <p><strong>Guardian Name:</strong> ${student.parent_name}</p>
    <p><strong>Fee Particulars:</strong> ${fee.fee_type}</p>
    <p><strong>Amount Paid:</strong> ₹${fee.amount.toLocaleString("en-IN")}</p>
    <p><strong>Payment Date:</strong> ${fee.paid_date}</p>
    <p><strong>Status:</strong> PAID IN FULL</p>
  `;
  document.getElementById("preview-modal").classList.remove("hidden");
}

function renderFeesTable() {
  document.getElementById("fees-table-body").innerHTML = state.fees.map(f => {
    const student = getApplicant(f.applicant_id);
    return `
      <tr>
        <td>REC-${f.id}</td>
        <td>${student ? student.name : "N/A"}</td>
        <td>${f.fee_type}</td>
        <td>₹${f.amount.toLocaleString("en-IN")}</td>
        <td>${statusBadge(f.status)}</td>
        <td><button class="btn btn-sm btn-light" onclick="openFeeReceipt(${f.id})">Receipt</button></td>
      </tr>
    `;
  }).join("");
}

/* 11. Admission Confirmation & Offer Letter */
function confirmAdmission(appId) {
  const app = state.applications.find(a => a.id === appId);
  if (app) {
    app.status = "Admitted";
    saveState();
    renderAll();
    showToast(`Admission confirmed for Application #${app.id}`);
  }
}

function openAdmissionLetter(appId) {
  const app = state.applications.find(a => a.id === appId);
  const student = getApplicant(app.applicant_id);
  document.getElementById("preview-title").textContent = "Provisional Admission Offer Letter";
  document.getElementById("preview-body").innerHTML = `
    <div style="text-align:center; border-bottom:2px solid #8B5CF6; padding-bottom:1rem; margin-bottom:1.25rem;">
      <h2 style="color:#8B5CF6;">AdmitSchool Academy</h2>
      <p>Office of Admissions &bull; Academic Year 2026–2027</p>
    </div>
    <p><strong>Date:</strong> ${new Date().toISOString().slice(0, 10)}</p>
    <p><strong>To,</strong><br>${student.name}<br>C/o ${student.parent_name}<br>${student.address}</p>
    <h3 style="margin-block:1rem; color:#6D28D9;">Subject: Offer of Admission — ${app.course}</h3>
    <p>Dear <strong>${student.name}</strong>,</p>
    <p style="margin-block:0.75rem;">
      Congratulations! Based on your academic performance (${app.academic_score}%) and entrance assessment score (${app.entrance_score}/100), we are pleased to confirm your admission to <strong>${app.course}</strong> for the 2026–2027 academic session under Application ID <strong>#${app.id}</strong>.
    </p>
    <p>Please present this letter at the campus registrar desk for ID card issuance and orientation scheduling.</p>
    <p style="margin-top:2rem;"><strong>Registrar &amp; Admissions Dean</strong><br>AdmitSchool</p>
  `;
  document.getElementById("preview-modal").classList.remove("hidden");
}

function renderAdmissionTable() {
  document.getElementById("admission-table-body").innerHTML = state.applications.map(app => {
    const student = getApplicant(app.applicant_id);
    const hasPaid = state.fees.some(f => f.applicant_id === app.applicant_id);
    return `
      <tr>
        <td>#${app.id}</td>
        <td>${student ? student.name : "N/A"}</td>
        <td>${app.course}</td>
        <td>${hasPaid ? statusBadge("Paid") : statusBadge("Pending")}</td>
        <td>${statusBadge(app.status)}</td>
        <td class="flex-gap">
          ${app.status !== "Admitted" ? `<button class="btn btn-sm btn-primary" onclick="confirmAdmission(${app.id})">Confirm</button>` : ""}
          <button class="btn btn-sm btn-light" onclick="openAdmissionLetter(${app.id})">Offer Letter</button>
        </td>
      </tr>
    `;
  }).join("");
}

document.getElementById("close-preview-btn").addEventListener("click", () => {
  document.getElementById("preview-modal").classList.add("hidden");
});

/* 12. Reports & CSV Export */
function renderReports() {
  const courses = [
    "Class 1 - 10 (CBSE)",
    "Class 1 - 10 (ICSE)",
    "Class 1 - 10 (State Board)",
    "11th Science",
    "11th Commerce",
    "11th Arts"
  ];

  document.getElementById("course-report-body").innerHTML = courses.map(c => {
    const apps = state.applications.filter(a => a.course === c);
    const admitted = apps.filter(a => a.status === "Admitted").length;
    const avg = apps.length
      ? (apps.reduce((s, a) => s + Number(a.academic_score), 0) / apps.length).toFixed(1) + "%"
      : "—";
    return `<tr><td>${c}</td><td>${apps.length}</td><td>${admitted}</td><td>${avg}</td></tr>`;
  }).join("");

  const genders = ["Female", "Male", "Other"];
  const totalStudents = state.applicants.length || 1;
  document.getElementById("demographic-report").innerHTML = genders.map(g => {
    const count = state.applicants.filter(a => a.gender === g).length;
    const pct = Math.round((count / totalStudents) * 100);
    return `
      <div>
        <div class="bar-row-top"><span>${g}</span><span>${count} (${pct}%)</span></div>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
      </div>
    `;
  }).join("");
}

document.getElementById("export-csv-btn").addEventListener("click", () => {
  const headers = ["App ID", "Applicant Name", "Email", "Course", "Academic Score", "Entrance Score", "Status", "Submitted Date"];
  const rows = state.applications.map(app => {
    const s = getApplicant(app.applicant_id) || {};
    return [app.id, `"${s.name || ""}"`, s.email || "", `"${app.course}"`, app.academic_score, app.entrance_score, app.status, app.submitted_date].join(",");
  });
  const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows].join("\n");
  const link = document.createElement("a");
  link.setAttribute("href", encodeURI(csvContent));
  link.setAttribute("download", "AdmitSchool_Admissions_Report.csv");
  document.body.appendChild(link);
  link.click();
  link.remove();
  showToast("CSV report downloaded.");
});

/* Initial Render */
function renderAll() {
  renderUserBadge();
  populateSelects();
  renderDashboard();
  renderApplicationsTable();
  renderApplicationDetail();
  renderDocumentsTable();
  renderReviewTable();
  renderExamTable();
  renderMeritTable();
  renderFeesTable();
  renderAdmissionTable();
  renderReports();
}

renderAll();