const editDialog = document.getElementById("editDialog");
const caseTitle = document.getElementById("caseTitle");
const caseCategory = document.getElementById("caseCategory");
const caseStatus = document.getElementById("caseStatus");
const dialogTitle = document.getElementById("dialogTitle");
const tbody = document.querySelector(".caseTable tbody");

let editingRow = null;

function openNewCase() {
  editingRow = null;
  dialogTitle.innerText = "Add Case";
  caseTitle.value = "";
  caseCategory.value = "Criminal";
  caseStatus.value = "Pending";
  editDialog.showModal();
}

function saveCase() {
  if (!caseTitle.value.trim()) {
    alert("Please fill all fields");
    return;
  }

  const title = caseTitle.value;
  const category = caseCategory.value;
  const status = caseStatus.value;

  const badgeClass =
    status === "Pending"
      ? "pending"
      : status === "Completed"
      ? "completed"
      : "in-progress";

  if (editingRow) {
    editingRow.children[1].innerText = title;
    editingRow.children[2].innerText = category;
    editingRow.children[3].innerHTML = `<span class="statusBadge ${badgeClass}">${status}</span>`;
  } else {
    const row = document.createElement("tr");
    row.innerHTML = `
            <td>${Math.floor(Math.random() * 10000)}</td>
            <td>${title}</td>
            <td>${category}</td>
            <td><span class="statusBadge ${badgeClass}">${status}</span></td>
            <td>
                <button class="actionBtn viewBtn">View</button>
                <button class="actionBtn editBtn">Edit</button>
                <button class="actionBtn deleteBtn">Delete</button>
            </td>
        `;
    tbody.appendChild(row);
  }

  editDialog.close();
}

tbody.addEventListener("click", (e) => {
  const row = e.target.closest("tr");
  if (!row) return;

  const id = row.children[0].innerText;
  const title = row.children[1].innerText;
  const category = row.children[2].innerText;
  const status = row.children[3].innerText;

  if (e.target.classList.contains("viewBtn")) {
    alert(
      `Case ID: ${id}\nTitle: ${title}\nCategory: ${category}\nStatus: ${status}`
    );
  }

  if (e.target.classList.contains("editBtn")) {
    editingRow = row;
    dialogTitle.innerText = "Edit Case";
    caseTitle.value = title;
    caseCategory.value = category;
    caseStatus.value = status;
    editDialog.showModal();
  }

  if (e.target.classList.contains("deleteBtn")) {
    if (confirm("Delete this case?")) {
      row.remove();
    }
  }
});
