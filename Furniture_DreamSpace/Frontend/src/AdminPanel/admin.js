async function fetchData(type) {
    const tableContainer = document.getElementById('tableContainer');
    const title = document.getElementById('tableTitle');
    const url = type === 'orders' ? 'http://localhost:8080/order/all' : 'http://localhost:8080/user/all';

    try {
        const response = await fetch(url);
        const data = await response.json();
        
        title.innerText = type === 'orders' ? "Product Orders List" : "Registered Users List";
        
        if (data.length === 0) {
            tableContainer.innerHTML = "<p>No data found in database.</p>";
            return;
        }

        let html = `<table><thead><tr>`;

        // Added table headers
        Object.keys(data[0]).forEach(key => html += `<th>${key.toUpperCase()}</th>`);
        
        // If the list is of users, add an 'ACTION' column
        if (type === 'users') {
            html += `<th>ACTION</th>`;
        }
        
        html += `</tr></thead><tbody>`;

        // Create rows for the data
        data.forEach(item => {
            html += `<tr>`;
            Object.values(item).forEach(val => html += `<td>${val}</td>`);
            
            // Show delete button only for users list
            if (type === 'users') {
                html += `<td>
                    <button onclick="deleteUser('${item.id || item.email}')" 
                            style="background:#e74c3c; color:white; border:none; padding:5px 10px; cursor:pointer; border-radius:3px;">
                        Delete
                    </button>
                </td>`;
            }
            html += `</tr>`;
        });
        html += `</tbody></table>`;
        
        tableContainer.innerHTML = html;
    } catch (error) {
        alert("Error fetching data. Ensure backend is running.");
    }
}

// New function to delete a user
async function deleteUser(identifier) {
    if (confirm("Are you sure you want to delete this user?")) {
        try 
        {
            // Check the URL according to your Spring Boot API
            const response = await fetch(`http://localhost:8080/user/delete/${identifier}`, {
                method: 'DELETE'
        });

            if (response.ok) {
                alert("User deleted successfully!");
                fetchData('users'); // Refresh the users list
            } else {
                const errorMsg = await response.text();
                alert("Failed to delete: " + errorMsg);
            }
        } catch (error) {
            console.error("Delete Error:", error);
            alert("Server error while deleting user.");
        }
    }
}

function logoutAdmin() {
    window.location.href = "../index.html"; 
}