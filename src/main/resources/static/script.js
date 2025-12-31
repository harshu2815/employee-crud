// Load employees when page loads
window.onload = loadEmployees;

function loadEmployees() {
    fetch("/employees")
        .then(response => response.json())
        .then(data => {
            const table = document.getElementById("empTable");
            table.innerHTML = "";

            data.forEach(emp => {
                table.innerHTML += `
                    <tr>
                        <td>${emp.name}</td>
                        <td>${emp.email}</td>
                        <td>${emp.department}</td>
                        <td>
                            <button onclick="deleteEmployee(${emp.id})">Delete</button>
                        </td>
                    </tr>
                `;
            });
        });
}

// Add employee
function addEmployee() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const dept = document.getElementById("dept").value;

    if (!name || !email || !dept) {
        alert("Please fill all fields");
        return;
    }

    const employee = {
        name: name,
        email: email,
        department: dept
    };

    fetch("/employees", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(employee)
    })
        .then(() => {
            clearForm();
            loadEmployees();
        });
}

// Delete employee
function deleteEmployee(id) {
    fetch(`/employees/${id}`, {
        method: "DELETE"
    })
        .then(() => loadEmployees());
}

function clearForm() {
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("dept").value = "";
}
