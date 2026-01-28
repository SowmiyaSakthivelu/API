async function employeeUserData() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const data = await response.json();
        console.log(data);
        const tableBody = document.getElementById('table-body');
        data.forEach(user => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.address.city}</td>
                <td>${user.phone}</td>
            `;
            tableBody.appendChild(row);
        });
    }
    catch (error) {
        console.error('Fetch error:', error);
    }
}
window.onload=employeeUserData;