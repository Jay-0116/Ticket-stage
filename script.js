// Sample ticket data
let tickets = [
    { id: 1, title: "Login issue", status: "Open" },
    { id: 2, title: "Email not working", status: "Closed" },
    { id: 3, title: "Printer problem", status: "Pending" },
    { id: 4, title: "Software install", status: "Open" }
];

// Count tickets
document.getElementById("total").innerText = tickets.length;
document.getElementById("open").innerText =
    tickets.filter(t => t.status === "Open").length;

document.getElementById("closed").innerText =
    tickets.filter(t => t.status === "Closed").length;

document.getElementById("pending").innerText =
    tickets.filter(t => t.status === "Pending").length;

// Show recent tickets
let table = document.getElementById("ticketTable");

tickets.forEach(t => {
    let row = `<tr>
        <td>${t.id}</td>
        <td>${t.title}</td>
        <td>${t.status}</td>
    </tr>`;
    table.innerHTML += row;
});