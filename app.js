const API_BASE = "https://localhost:7178/api";

let departments = [];
let employees = [];

async function apiGetDepartments() {
	const res = await fetch(`${API_BASE}/Departments`);
	return res.json();
}
async function apiGetDepartment(id) {
	const res = await fetch(`${API_BASE}/Departments/${id}`);
	return res.json();
}
async function apiCreateDepartment(data) {
	const res = await fetch(`${API_BASE}/Departments`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(data),
	});
	return res.json();
}
async function apiUpdateDepartment(id, data) {
	const res = await fetch(`${API_BASE}/Departments/${id}`, {
		method: "PUT",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(data),
	});
	return res.json();
}
async function apiDeleteDepartment(id) {
	await fetch(`${API_BASE}/Departments/${id}`, { method: "DELETE" });
}

async function apiGetEmployees() {
	const res = await fetch(`${API_BASE}/Employees`);
	return res.json();
}
async function apiGetEmployee(id) {
	const res = await fetch(`${API_BASE}/Employees/${id}`);
	return res.json();
}
async function apiGetEmployeesByDepartment(departmentId) {
	const res = await fetch(`${API_BASE}/Employees/department/${departmentId}`);
	return res.json();
}
async function apiCreateEmployee(data) {
	const res = await fetch(`${API_BASE}/Employees`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(data),
	});
	return res.json();
}
async function apiUpdateEmployee(id, data) {
	const res = await fetch(`${API_BASE}/Employees/${id}`, {
		method: "PUT",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(data),
	});
	return res.json();
}
async function apiDeleteEmployee(id) {
	await fetch(`${API_BASE}/Employees/${id}`, { method: "DELETE" });
}

const ALL_PAGES = ["welcome-page", "employees-page", "departments-page"];

async function showPage(pageId) {
	ALL_PAGES.forEach((id) => {
		document.getElementById(id).classList.add("hidden");
	});

	document.getElementById(pageId).classList.remove("hidden");

	if (pageId === "employees-page") {
		await loadDepartments();
		await renderEmployeeTable();
	}
	if (pageId === "departments-page") {
		await loadDepartments();
		await renderDepartmentTable();
	}
}

function unwrap(data) {
	if (Array.isArray(data)) return data;
	if (data && Array.isArray(data.$values)) return data.$values;
	if (data && Array.isArray(data.data)) return data.data;
	return [];
}

async function loadDepartments() {
	departments = unwrap(await apiGetDepartments());
}

function getDeptName(departmentId) {
	const dept = departments.find((d) => d.id === departmentId);
	return dept ? dept.name : "—";
}

function formatDate(dateStr) {
	if (!dateStr) return "—";
	const date = new Date(dateStr);
	return date.toLocaleDateString("en-GB", {
		day: "2-digit",
		month: "short",
		year: "numeric",
	});
}

async function renderEmployeeTable() {
	populateDeptFilterDropdown();

	const tbody = document.getElementById("emp-tbody");
	const nameFilter = document
		.getElementById("emp-search-name")
		.value.toLowerCase();
	const deptFilter = document.getElementById("emp-search-dept").value;

	employees = unwrap(await apiGetEmployees());

	const filtered = employees.filter((emp) => {
		const matchesName = emp.fullName.toLowerCase().includes(nameFilter);
		const matchesDept =
			deptFilter === "" || emp.departmentId === parseInt(deptFilter);
		return matchesName && matchesDept;
	});

	if (filtered.length === 0) {
		tbody.innerHTML = `<tr class="empty-row"><td colspan="9">No employees found.</td></tr>`;
		return;
	}

	tbody.innerHTML = filtered
		.map(
			(emp) => `
    <tr>
      <td>${emp.id}</td>
      <td><strong>${emp.fullName}</strong></td>
      <td>${emp.email}</td>
      <td>${emp.phoneNumber}</td>
      <td><span class="badge-dept">${getDeptName(emp.departmentId)}</span></td>
      <td>${emp.jobTitle}</td>
      <td>${formatDate(emp.hireDate)}</td>
      <td>
        <span class="${emp.isActive ? "badge-active" : "badge-inactive"}">
          ${emp.isActive ? "Active" : "Inactive"}
        </span>
      </td>
      <td>
        <button class="btn-edit"   onclick="openEditEmployeeModal(${emp.id})">
          <i class="bi bi-pencil"></i> Edit
        </button>
        <button class="btn-delete" onclick="confirmDeleteEmployee(${emp.id})">
          <i class="bi bi-trash"></i> Delete
        </button>
      </td>
    </tr>
  `,
		)
		.join("");
}

function filterEmployees() {
	renderEmployeeTable();
}

function populateDeptFilterDropdown() {
	const select = document.getElementById("emp-search-dept");
	const current = select.value;

	select.innerHTML =
		`<option value="">All Departments</option>` +
		departments
			.map((d) => `<option value="${d.id}">${d.name}</option>`)
			.join("");

	select.value = current;
}

function populateDeptSelectInModal(selectedId = null) {
	const select = document.getElementById("emp-dept");
	select.innerHTML =
		`<option value="">— Select Department —</option>` +
		departments
			.map(
				(d) =>
					`<option value="${d.id}" ${d.id === selectedId ? "selected" : ""}>${d.name}</option>`,
			)
			.join("");
}

function openEmployeeModal() {
	clearEmployeeForm();
	document.getElementById("emp-modal-title").textContent = "Add Employee";
	document.getElementById("emp-save-label").textContent = "Save Employee";
	document.getElementById("emp-id").value = "";
	document.getElementById("emp-hiredate").value = new Date()
		.toISOString()
		.split("T")[0];
	populateDeptSelectInModal();
	new bootstrap.Modal(document.getElementById("emp-modal")).show();
}

function openEditEmployeeModal(empId) {
	const emp = employees.find((e) => e.id === empId);
	if (!emp) return;

	clearEmployeeForm();
	document.getElementById("emp-modal-title").textContent = "Edit Employee";
	document.getElementById("emp-save-label").textContent = "Update Employee";

	document.getElementById("emp-id").value = emp.id;
	document.getElementById("emp-fullname").value = emp.fullName;
	document.getElementById("emp-email").value = emp.email;
	document.getElementById("emp-mobile").value = emp.phoneNumber;
	document.getElementById("emp-jobtitle").value = emp.jobTitle;
	document.getElementById("emp-hiredate").value = emp.hireDate
		? emp.hireDate.split("T")[0]
		: "";
	document.getElementById("emp-isactive").value = emp.isActive
		? "true"
		: "false";

	populateDeptSelectInModal(emp.departmentId);
	new bootstrap.Modal(document.getElementById("emp-modal")).show();
}

function clearEmployeeForm() {
	const fields = [
		"emp-fullname",
		"emp-email",
		"emp-mobile",
		"emp-jobtitle",
		"emp-hiredate",
	];
	fields.forEach((id) => {
		const el = document.getElementById(id);
		el.value = "";
		el.classList.remove("is-invalid");
	});
	document.getElementById("emp-dept").value = "";
	document.getElementById("emp-isactive").value = "true";
	document
		.querySelectorAll(".invalid-feedback")
		.forEach((el) => el.classList.remove("visible"));
}

async function saveEmployee() {
	if (!validateEmployeeForm()) return;

	const id = document.getElementById("emp-id").value;

	const payload = {
		fullName: document.getElementById("emp-fullname").value.trim(),
		email: document.getElementById("emp-email").value.trim(),
		phoneNumber: document.getElementById("emp-mobile").value.trim(),
		departmentId: parseInt(document.getElementById("emp-dept").value),
		jobTitle: document.getElementById("emp-jobtitle").value.trim(),
		hireDate: document.getElementById("emp-hiredate").value,
		isActive: document.getElementById("emp-isactive").value === "true",
	};

	try {
		if (id) {
			await apiUpdateEmployee(parseInt(id), payload);
			showToast("Employee updated successfully.", "success");
		} else {
			await apiCreateEmployee(payload);
			showToast("Employee added successfully.", "success");
		}

		bootstrap.Modal.getInstance(document.getElementById("emp-modal")).hide();
		renderEmployeeTable();
	} catch (err) {
		showToast("Something went wrong. Please try again.", "danger");
	}
}

function validateEmployeeForm() {
	let isValid = true;

	const fullName = document.getElementById("emp-fullname").value.trim();
	setFieldValidity(
		"emp-fullname",
		"err-fullname",
		fullName.length >= 3 && fullName.length <= 100,
	);
	if (fullName.length < 3 || fullName.length > 100) isValid = false;

	const email = document.getElementById("emp-email").value.trim();
	const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
	setFieldValidity("emp-email", "err-email", emailOk);
	if (!emailOk) isValid = false;

	const mobile = document.getElementById("emp-mobile").value.trim();
	const mobileOk = /^01[0125][0-9]{8}$/.test(mobile);
	setFieldValidity("emp-mobile", "err-mobile", mobileOk);
	if (!mobileOk) isValid = false;

	const dept = document.getElementById("emp-dept").value;
	setFieldValidity("emp-dept", "err-dept", dept !== "");
	if (!dept) isValid = false;

	const jobTitle = document.getElementById("emp-jobtitle").value.trim();
	setFieldValidity(
		"emp-jobtitle",
		"err-jobtitle",
		jobTitle.length >= 2 && jobTitle.length <= 100,
	);
	if (jobTitle.length < 2 || jobTitle.length > 100) isValid = false;

	const hireDate = document.getElementById("emp-hiredate").value;
	setFieldValidity("emp-hiredate", "err-hiredate", hireDate !== "");
	if (!hireDate) isValid = false;

	return isValid;
}

function setFieldValidity(fieldId, errId, valid) {
	const field = document.getElementById(fieldId);
	const err = document.getElementById(errId);
	if (valid) {
		field.classList.remove("is-invalid");
		err.classList.remove("visible");
	} else {
		field.classList.add("is-invalid");
		err.classList.add("visible");
	}
}

function confirmDeleteEmployee(empId) {
	const emp = employees.find((e) => e.id === empId);

	document.getElementById("confirm-title").textContent = "Delete Employee";
	document.getElementById("confirm-msg").textContent =
		`Are you sure you want to delete "${emp ? emp.fullName : "this employee"}"? This cannot be undone.`;

	document.getElementById("confirm-ok-btn").onclick = async () => {
		try {
			await apiDeleteEmployee(empId);
			showToast("Employee deleted.", "success");
			bootstrap.Modal.getInstance(
				document.getElementById("confirm-modal"),
			).hide();
			renderEmployeeTable();
		} catch {
			showToast("Delete failed. Please try again.", "danger");
		}
	};

	new bootstrap.Modal(document.getElementById("confirm-modal")).show();
}

async function renderDepartmentTable() {
	const tbody = document.getElementById("dept-tbody");
	const query = document.getElementById("dept-search").value.toLowerCase();

	employees = unwrap(await apiGetEmployees());

	const filtered = departments.filter((d) =>
		d.name.toLowerCase().includes(query),
	);

	if (filtered.length === 0) {
		tbody.innerHTML = `<tr class="empty-row"><td colspan="5">No departments found.</td></tr>`;
		return;
	}

	tbody.innerHTML = filtered
		.map((dept) => {
			const empCount = employees.filter(
				(e) => e.departmentId !== null && e.departmentId === dept.id,
			).length;

			return `
      <tr>
        <td>${dept.id}</td>
        <td><strong>${dept.name}</strong></td>
        <td>${dept.description || "<em style='color:#94a3b8'>No description</em>"}</td>
        <td>${empCount}</td>
        <td>
          <button class="btn-edit"   onclick="openEditDeptModal(${dept.id})">
            <i class="bi bi-pencil"></i> Edit
          </button>
          <button class="btn-delete" onclick="confirmDeleteDepartment(${dept.id})">
            <i class="bi bi-trash"></i> Delete
          </button>
        </td>
      </tr>
    `;
		})
		.join("");
}

function filterDepartments() {
	renderDepartmentTable();
}

function openDeptModal() {
	clearDeptForm();
	document.getElementById("dept-modal-title").textContent = "Add Department";
	document.getElementById("dept-save-label").textContent = "Save Department";
	document.getElementById("dept-id").value = "";
	new bootstrap.Modal(document.getElementById("dept-modal")).show();
}

function openEditDeptModal(deptId) {
	const dept = departments.find((d) => d.id === deptId);
	if (!dept) return;

	clearDeptForm();
	document.getElementById("dept-modal-title").textContent = "Edit Department";
	document.getElementById("dept-save-label").textContent = "Update Department";
	document.getElementById("dept-id").value = dept.id;
	document.getElementById("dept-name").value = dept.name;
	document.getElementById("dept-desc").value = dept.description || "";

	new bootstrap.Modal(document.getElementById("dept-modal")).show();
}

function clearDeptForm() {
	document.getElementById("dept-name").value = "";
	document.getElementById("dept-desc").value = "";
	document.getElementById("dept-name").classList.remove("is-invalid");
	document.getElementById("err-dept-name").classList.remove("visible");
}

async function saveDepartment() {
	const name = document.getElementById("dept-name").value.trim();

	const nameOk = name.length >= 2 && name.length <= 100;
	setFieldValidity("dept-name", "err-dept-name", nameOk);
	if (!nameOk) return;

	const id = document.getElementById("dept-id").value;
	const payload = {
		name: name,
		description: document.getElementById("dept-desc").value.trim(),
	};

	try {
		if (id) {
			await apiUpdateDepartment(parseInt(id), payload);
			showToast("Department updated successfully.", "success");
		} else {
			await apiCreateDepartment(payload);
			showToast("Department added successfully.", "success");
		}

		bootstrap.Modal.getInstance(document.getElementById("dept-modal")).hide();
		await loadDepartments();
		renderDepartmentTable();
	} catch (err) {
		showToast("Something went wrong. Please try again.", "danger");
	}
}

function confirmDeleteDepartment(deptId) {
	const dept = departments.find((d) => d.id === deptId);
	const empCount = employees.filter((e) => e.departmentId === deptId).length;

	document.getElementById("confirm-title").textContent = "Delete Department";
	document.getElementById("confirm-msg").textContent =
		empCount > 0
			? `"${dept?.name}" has ${empCount} employee(s) mapped to it. Deleting it will unmap them. Continue?`
			: `Are you sure you want to delete "${dept?.name}"?`;

	document.getElementById("confirm-ok-btn").onclick = async () => {
		try {
			await apiDeleteDepartment(deptId);
			showToast("Department deleted.", "success");
			bootstrap.Modal.getInstance(
				document.getElementById("confirm-modal"),
			).hide();
			await loadDepartments();
			renderDepartmentTable();
		} catch {
			showToast("Delete failed. Please try again.", "danger");
		}
	};

	new bootstrap.Modal(document.getElementById("confirm-modal")).show();
}

function showToast(message, type = "primary") {
	const toastEl = document.getElementById("app-toast");
	const toastMsg = document.getElementById("toast-msg");

	toastEl.className = `toast align-items-center text-white border-0 bg-${type}`;
	toastMsg.textContent = message;

	new bootstrap.Toast(toastEl, { delay: 3000 }).show();
}
