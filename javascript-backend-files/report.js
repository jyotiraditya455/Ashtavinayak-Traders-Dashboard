document.addEventListener('DOMContentLoaded', () => {
    loadReportCustomers();
    loadLaborsForReport();
});


//open report modals
function showCustomerReportForm() {
    document.getElementById("report-options-section").style.display = "none";
    document.getElementById("customer-reports-section").style.display = "block";
}

function showLaborReportForm() {
    document.getElementById("report-options-section").style.display = "none";
    document.getElementById("labor-reports-section").style.display = "block";
}

function backToReportMain() {
    document.getElementById("customer-reports-section").style.display = "none";
    document.getElementById("labor-reports-section").style.display = "none";
    document.getElementById("report-options-section").style.display = "block";
}




// Load selected customer's info
function loadReportCustomers() {
    fetch('http://localhost:5500/getCustomer')
        .then(res => res.json())
        .then(customers => {
            const select = document.getElementById("report-customer-select");
            select.innerHTML = `<option value="">-- Select a Customer --</option>`;
            customers.forEach(c => {
                const option = document.createElement("option");
                option.value = c.id;
                option.textContent = c.name;
                option.dataset.mobile = c.mobile;
                option.dataset.address = c.city;
                option.dataset.dues = c.dues;
                select.appendChild(option);
            });
        });
}

function loadCustomerDetailsForReport() {
    const select = document.getElementById("report-customer-select");
    const selected = select.options[select.selectedIndex];
    document.getElementById("report-customer-contact").value = selected.dataset.mobile || "";
    document.getElementById("report-customer-address").value = selected.dataset.address || "";
}



// Generate customer sales report
function generateCustomerSalesReport() {
    const customerId = document.getElementById('report-customer-select').value;
    const fromDate = document.getElementById('from-date').value;
    const toDate = document.getElementById('to-date').value;

    if (!customerId || !fromDate || !toDate) {
        alert("Please fill in all fields.");
        return;
    }

    fetch(`http://localhost:5500/getCustomerSalesReport?customerId=${customerId}&fromDate=${fromDate}&toDate=${toDate}`)
        .then(res => res.json())
        .then(sales => {
            const container = document.getElementById('sales-report-result');
            if (sales.length === 0) {
                container.innerHTML = "<p>No sales found in this range.</p>";
                return;
            }


            const selected = document.getElementById("report-customer-select").selectedOptions[0];
            const currentDues = parseFloat(selected.dataset.dues || 0);

            let html = `
                <table class="styled-table" border="1" cellspacing="0" cellpadding="5">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Date</th>
                            <th>Product</th>
                            <th>Quantity</th>
                            <th>Vehicle</th>
                            <th>Price (₹)</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
            `;

            let total = 0;
            sales.forEach((sale, i) => {
                html += `
                    <tr>
                        <td>${i + 1}</td>
                        <td>${new Date(sale.date).toLocaleDateString()}</td>
                        <td>${sale.product}</td>
                        <td>${sale.quantity}</td>
                        <td>${sale.vehicle}</td>
                        <td>${parseFloat(sale.price).toFixed(2)}</td>
                        <td>${sale.status || 'Unpaid'}</td>
                    </tr>
                `;
                total += parseFloat(sale.price);
            });

            html += `
                    <tr>
                        <td colspan="5"><strong>Total</strong></td>
                        <td><strong>₹${total.toFixed(2)}</strong></td>
                        <td></td>
                    </tr>
                    </tbody>
                </table>
                <p style="margin-top: 10px;"><strong>Pending Dues: ₹${currentDues.toFixed(2)}</strong></p>
                <button onclick="downloadPDF()" class="btn-blue" style="margin-top: 15px;">Download PDF</button>
            `;

            container.innerHTML = html;

            // Store sales for PDF
            window.currentSalesReport = {
                sales,
                total,
                customerName: selected.textContent,
                fromDate,
                toDate,
                currentDues
            };
        });
}


// Download PDF function
function downloadPDF() {
    const { sales, total, customerName, fromDate, toDate, currentDues } = window.currentSalesReport;
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text(`Sales Report - ${customerName}`, 14, 20);

    doc.setFontSize(10);
    doc.text(`From: ${fromDate}    To: ${toDate}`, 14, 28);

    const headers = [["#", "Date", "Product", "Quantity", "Vehicle", "Price (₹)", "Status"]];
    const rows = sales.map((s, i) => [
        i + 1,
        new Date(s.date).toLocaleDateString(),
        s.product,
        s.quantity,
        s.vehicle,
        parseFloat(s.price).toFixed(2),
        s.status || "Unpaid"
    ]);

    rows.push(["", "", "", "", "Total", total.toFixed(2), ""]);

    doc.autoTable({
        startY: 32,
        head: headers,
        body: rows,
        theme: "grid",
    });

    doc.setFontSize(12);
    const finalY = doc.previousAutoTable.finalY + 10;
    doc.text(`Pending Dues: ${currentDues.toFixed(2)}`, 14, finalY);

    doc.save(`${customerName}_Sales_Report.pdf`);

    // Clear form and report after download
    document.getElementById("customer-sales-form").reset();
    document.getElementById("sales-report-result").innerHTML = "";
}




//LABORS REPORTS

function loadLaborsForReport() {
    fetch("http://localhost:5500/getLabors")
        .then(res => res.json())
        .then(labors => {
            const select = document.getElementById("report-labor-select");
            select.innerHTML = `<option value="">-- Select Labor --</option>`;
            labors.forEach(l => {
                const opt = document.createElement("option");
                opt.value = l.id;
                opt.textContent = l.name;
                opt.setAttribute("data-mobile", l.mobile);
                opt.setAttribute("data-city", l.city);
                select.appendChild(opt);
            });
        })
        .catch(err => {
            console.error("Failed to load labors:", err);
        });
}

function loadLaborDetailsForReport() {
    const select = document.getElementById("report-labor-select");
    const selected = select.options[select.selectedIndex];

    document.getElementById("report-labor-mobile").value = selected.getAttribute("data-mobile") || "";
    document.getElementById("report-labor-city").value = selected.getAttribute("data-city") || "";
}


function generateLaborSalaryReport() {
    const laborId = document.getElementById("report-labor-select").value;
    const fromDate = document.getElementById("labor-from-date").value;
    const toDate = document.getElementById("labor-to-date").value;

    if (!laborId || !fromDate || !toDate) {
        alert("Please fill in all fields");
        return;
    }

    fetch(`http://localhost:5500/getLaborSalaryReport?laborId=${laborId}&fromDate=${fromDate}&toDate=${toDate}`)
        .then(res => res.json())
        .then(salaries => {
            const container = document.getElementById("labor-report-result");

            if (!salaries.length) {
                container.innerHTML = "<p>No salary records found in this range.</p>";
                return;
            }

            let html = `
                <table class="styled-table" border="1" cellspacing="0" cellpadding="5">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Date</th>
                            <th>From</th>
                            <th>To</th>
                            <th>Amount</th>
                        </tr>
                    </thead>
                    <tbody>
            `;

            let total = 0;
            salaries.forEach((s, i) => {
                html += `
                    <tr>
                        <td>${i + 1}</td>
                        <td>${new Date(s.created_at).toLocaleDateString()}</td>
                        <td>${new Date(s.from_date).toLocaleDateString()}</td>
                        <td>${new Date(s.to_date).toLocaleDateString()}</td>
                        <td>₹${parseFloat(s.salary_amount).toFixed(2)}</td>
                    </tr>
                `;
                total += parseFloat(s.salary_amount);
            });

            html += `
                    <tr>
                        <td colspan="4"><strong>Total</strong></td>
                        <td><strong>₹${total.toFixed(2)}</strong></td>
                    </tr>
                    </tbody>
                </table>
                <button onclick="downloadLaborPDF()" class="btn-blue" style="margin-top: 10px;">Download PDF</button>
            `;

            container.innerHTML = html;

            window.currentLaborReport = {
                salaries,
                total,
                laborName: document.getElementById("report-labor-select").selectedOptions[0].textContent,
                fromDate,
                toDate
            };
        });
}

function downloadLaborPDF() {
    const { salaries, total, laborName, fromDate, toDate } = window.currentLaborReport;
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text(`Labor Salary Report - ${laborName}`, 14, 20);

    doc.setFontSize(10);
    doc.text(`From: ${fromDate}    To: ${toDate}`, 14, 28);

    const headers = [["#", "Date", "From", "To", "Amount"]];
    const rows = salaries.map((s, i) => [
        i + 1,
        new Date(s.created_at).toLocaleDateString(),
        new Date(s.from_date).toLocaleDateString(),
        new Date(s.to_date).toLocaleDateString(),
        parseFloat(s.salary_amount).toFixed(2)
    ]);

    rows.push(["", "", "", "Total", total.toFixed(2)]);

    doc.autoTable({
        startY: 32,
        head: headers,
        body: rows,
        theme: "grid",
    });

    doc.save(`${laborName}_Salary_Report.pdf`);
    // Clear the report fields after download
    document.getElementById("labor-report-form").reset();
    document.getElementById("labor-report-result").innerHTML = "";
}
