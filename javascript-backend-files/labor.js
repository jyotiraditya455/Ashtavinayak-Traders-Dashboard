// // Sample Labor Data
// let labors = [];

// let currentLaborPage = 1;
// const rowsPerPageLabor = 10;

// // Render Labor Data with Pagination
// function renderLabors() {
//     const tableBody = document.getElementById('labor-table-body');
//     tableBody.innerHTML = '';

//     const startIndex = (currentLaborPage - 1) * rowsPerPageLabor;
//     const endIndex = startIndex + rowsPerPageLabor;
//     const paginatedLabors = labors.slice(startIndex, endIndex);

//     paginatedLabors.forEach((labor, index) => {
//         const row = `
//             <tr>
//                 <td>${startIndex + index + 1}</td>
//                 <td>${labor.name}</td>
//                 <td>${labor.city}</td>
//                 <td>${labor.mobile}</td>
//                 <td>${labor.salary}</td>
//                 <td>
//                     <button class="btn-green" onclick="editLabor(${startIndex + index})">✎</button>
//                     <button class="btn-red" onclick="deleteLabor(${startIndex + index})">🗑</button>
//                 </td>
//             </tr>
//         `;
//         tableBody.innerHTML += row;
//     });

//     // Handle pagination button states
//     document.getElementById('prevLaborBtn').disabled = currentLaborPage === 1;
//     document.getElementById('nextLaborBtn').disabled = endIndex >= labors.length;
//     document.getElementById('labor-page-number').innerText = `Page ${currentLaborPage}`;
// }

// // Pagination Controls
// function nextLaborPage() {
//     if (currentLaborPage * rowsPerPageLabor < labors.length) {
//         currentLaborPage++;
//         renderLabors();
//     }
// }

// function prevLaborPage() {
//     if (currentLaborPage > 1) {
//         currentLaborPage--;
//         renderLabors();
//     }
// }

// // Pop-up Form Controls
// function openLaborForm() {
//     document.getElementById("laborForm").style.display = "block";
// }

// function closeLaborForm() {
//     document.getElementById("laborForm").style.display = "none";
//     clearLaborForm();
// }

// // Clear Form Fields
// function clearLaborForm() {
//     document.getElementById("laborName").value = "";
//     document.getElementById("laborCity").value = "";
//     document.getElementById("laborMobile").value = "";
//     document.getElementById("laborSalary").value = "";
// }

// // Add New Labor
// function addLabor() {
//     const name = document.getElementById("laborName").value;
//     const city = document.getElementById("laborCity").value;
//     const mobile = document.getElementById("laborMobile").value;
//     const salary = document.getElementById("laborSalary").value;

//     if (name && city && mobile && salary) {
//         labors.push({ name, city, mobile, salary });
//         closeLaborForm();
//         renderLabors();
//     } else {
//         alert("Please fill all fields!");
//     }
// }

// // Delete Labor
// function deleteLabor(index) {
//     labors.splice(index, 1);
//     renderLabors();
// }

// // Edit Labor
// function editLabor(index) {
//     const labor = labors[index];

//     // Populate form with labor data for editing
//     document.getElementById("laborName").value = labor.name;
//     document.getElementById("laborCity").value = labor.city;
//     document.getElementById("laborMobile").value = labor.mobile;
//     document.getElementById("laborSalary").value = labor.salary;

//     openLaborForm();

//     // Remove the old record so the updated data is added again
//     labors.splice(index, 1);
// }

// // Initial render
// renderLabors();


let labors = [];

// Pagination
let currentLaborPage = 1;
const laborRowsPerPage = 10;

// Open and Close Labor Form
function openLaborForm() {
    document.getElementById("laborForm").style.display = "block";
}

function closeLaborForm() {
    document.getElementById("laborForm").style.display = "none";
    clearLaborForm();
}

// Clear Form Fields
function clearLaborForm() {
    document.getElementById("laborName").value = "";
    document.getElementById("laborCity").value = "";
    document.getElementById("laborMobile").value = "";
    document.getElementById("laborSalary").value = "";
}

// Fetch Labors from Database
function fetchLabors() {
    fetch("http://localhost:5500/getLabors")
        .then(response => response.json())
        .then(data => {
            labors = data;
            renderLabors();
        })
        .catch(error => console.error("Error fetching labors:", error));
}

// Render Labors in Table
function renderLabors() {
    updateLaborCount(); // Update labor count
    
    const searchInput = document.getElementById("search-labor").value.toLowerCase();
    const tableBody = document.getElementById("labor-table-body");
    tableBody.innerHTML = "";

    const startIndex = (currentLaborPage - 1) * laborRowsPerPage;
    const endIndex = startIndex + laborRowsPerPage;
    const paginatedLabors = labors.slice(startIndex, endIndex);

    paginatedLabors.forEach((labor, index) => {
        const row = `
            <tr>
                <td>${startIndex + index + 1}</td>
                <td>${labor.name}</td>
                <td>${labor.city}</td>
                <td>${labor.mobile}</td>
                <td>${labor.salary}</td>
                <td>
                    <button class="btn-green" onclick="openEditLaborForm(${labor.id})">✎</button>
                    <button class="btn-red" onclick="deleteLabor(${labor.id})">🗑</button>
                    <button class="btn-blue" onclick="openSalaryReceiptForm(${labor.id})">₹</button>
                </td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });

    document.getElementById("prevLaborBtn").disabled = currentLaborPage === 1;
    document.getElementById("nextLaborBtn").disabled = endIndex >= labors.length;
    document.getElementById("labor-page-number").innerText = `Page ${currentLaborPage}`;
}

// Pagination Controls
function nextLaborPage() {
    if ((currentLaborPage * laborRowsPerPage) < labors.length) {
        currentLaborPage++;
        renderLabors();
    }
}

function prevLaborPage() {
    if (currentLaborPage > 1) {
        currentLaborPage--;
        renderLabors();
    }
}

// Add Labor to Database
function addLabor() {
    const name = document.getElementById("laborName").value.trim();
    const city = document.getElementById("laborCity").value.trim();
    const mobile = document.getElementById("laborMobile").value.trim();
    const salary = document.getElementById("laborSalary").value.trim();

    if (!name || !city || !mobile || !salary) {
        alert("Please fill all fields!");
        return;
    }

    fetch("http://localhost:5500/addLabor", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, city, mobile, salary })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            alert("Labor added successfully!");
            closeLaborForm();
            updateLaborCount();
            clearLaborForm();
            fetchLabors();
        } else {
            alert("Error adding labor: " + data.message);
        }
    })
    .catch(error => {
        console.error("Error:", error);
        alert("Failed to add labor.");
    });
}

// Search Labor
function searchLabor() {
    let query = document.getElementById("search-labor").value.toLowerCase();
    let filteredLabors = labors.filter(labor =>
        labor.name.toLowerCase().includes(query)
    );
    renderFilteredLabors(filteredLabors);
}

function renderFilteredLabors(filteredLabors) {
    const tableBody = document.getElementById("labor-table-body");
    tableBody.innerHTML = "";

    filteredLabors.forEach((labor, index) => {
        const row = `
            <tr>
                <td>${index + 1}</td>
                <td>${labor.name}</td>
                <td>${labor.city}</td>
                <td>${labor.mobile}</td>
                <td>${labor.salary}</td>
                <td>
                    <button class="btn-green" onclick="openEditLaborForm(${labor.id})">✎</button>
                    <button class="btn-red" onclick="deleteLabor(${labor.id})">🗑</button>
                </td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });
}

// Initial Fetch
fetchLabors();
renderLabors();


function deleteLabor(laborId) {
    if (!confirm("Are you sure you want to delete this labor?")) return;

    fetch(`http://localhost:5500/deleteLabor/${laborId}`, {
        method: "DELETE",
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            labors = labors.filter(labor => labor.id !== laborId);
            renderLabors(); // Refresh the table
            updateLaborCount(); // Update labor count
        } else {
            alert("Failed to delete labor.");
        }
    })
    .catch(error => console.error("Error deleting labor:", error));
}


function openEditLaborForm(laborId) {
    const labor = labors.find(lab => lab.id === laborId);

    if (!labor) return alert("Labor not found!");

    document.getElementById("editLaborId").value = labor.id;
    document.getElementById("editLaborName").value = labor.name;
    document.getElementById("editLaborCity").value = labor.city;
    document.getElementById("editLaborMobile").value = labor.mobile;
    document.getElementById("editLaborSalary").value = labor.salary;

    document.getElementById("editLaborForm").style.display = "block";
}


function closeEditLaborForm() {
    document.getElementById("editLaborForm").style.display = "none";
}

function updateLabor() {
    const id = document.getElementById("editLaborId").value;
    const name = document.getElementById("editLaborName").value;
    const city = document.getElementById("editLaborCity").value;
    const mobile = document.getElementById("editLaborMobile").value;
    const salary = document.getElementById("editLaborSalary").value;

    if (!name || !city || !mobile || isNaN(salary)) {
        alert("Please enter valid details!");
        return;
    }

    fetch("http://localhost:5500/updateLabor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, name, city, mobile, salary }),
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            const labor = labors.find(lab => lab.id == id);
            if (labor) {
                labor.name = name;
                labor.city = city;
                labor.mobile = mobile;
                labor.salary = salary;
            }

            closeEditLaborForm();
            updateLaborCount();
            renderLabors(); // Refresh the table
        } else {
            alert("Failed to update labor.");
        }
    })
    .catch(error => console.error("Error updating labor:", error));
}

// LABOR COUNT FUNCTION
function updateLaborCount() {
    fetch("http://localhost:5500/getLabors")
        .then(response => response.json())
        .then(data => {
            document.getElementById("labor-count").innerText = data.length;
        })
        .catch(error => console.error("Error fetching labor count:", error));
}
updateLaborCount(); // Call this function to update the count when the page loads



// SALARY RECEIPT FORM
function openSalaryReceiptForm(laborId) {
    const labor = labors.find(lab => lab.id === laborId);
    if (!labor) return alert("Labor not found!");

    document.getElementById("salaryLaborId").value = labor.id;
    document.getElementById("salaryLaborName").value = labor.name;
    document.getElementById("salaryLaborMobile").value = labor.mobile;
    document.getElementById("salaryAmount").value = labor.salary;

    document.getElementById("salaryReceiptForm").style.display = "block";
}


function closeSalaryReceiptForm() {
    document.getElementById("salaryReceiptForm").style.display = "none";
    document.getElementById("fromDate").value = "";
    document.getElementById("toDate").value = "";
}

function submitSalaryReceipt() {
    const id = document.getElementById("salaryLaborId").value;
    const name = document.getElementById("salaryLaborName").value;
    const mobile = document.getElementById("salaryLaborMobile").value;
    const salary = document.getElementById("salaryAmount").value;
    const fromDate = document.getElementById("fromDate").value;
    const toDate = document.getElementById("toDate").value;

    if (!fromDate || !toDate || !salary) {
        alert("Please fill in all fields.");
        return;
    }

    fetch("http://localhost:5500/addSalaryReceipt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ labor_id: id, name, mobile, salary, fromDate, toDate })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            alert("Salary receipt submitted!");
            closeSalaryReceiptForm();
        } else {
            alert("Failed to submit receipt.");
        }
    })
    .catch(error => {
        console.error("Error submitting receipt:", error);
    });
}

