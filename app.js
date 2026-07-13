const shipments = [
    { id: "AZ-9842", carrier: "Apex Logistics", origin: "LKO1", destination: "DEL4", type: "Outbound", status: "Delayed", exception: "Carrier Delay" },
    { id: "AZ-1102", carrier: "Swift Transport", origin: "MBD01", destination: "LKO1", type: "Inbound", status: "On-Time", exception: "None" },
    { id: "AZ-5561", carrier: "LogiTrans India", origin: "BOM3", destination: "PNQ1", type: "Outbound", status: "Critical", exception: "Weather Block" }
];

document.addEventListener("DOMContentLoaded", () => {
    renderTable(shipments);

    // Event listener for dropdown filtering
    document.getElementById("statusFilter").addEventListener("change", (e) => {
        const selection = e.target.value;
        if (selection === "all") {
            renderTable(shipments);
        } else {
            const filtered = shipments.filter(ship => ship.status === selection);
            renderTable(filtered);
        }
    });
});

function renderTable(data) {
    const tableBody = document.getElementById("shipment-rows");
    tableBody.innerHTML = ""; // Clear existing rows

    data.forEach(shipment => {
        const row = document.createElement("tr");
        row.className = shipment.status.toLowerCase();
        
        row.innerHTML = `
            <td><strong>${shipment.id}</strong></td>
            <td>${shipment.carrier}</td>
            <td>${shipment.origin} &rarr; ${shipment.destination}</td>
            <td>${shipment.type}</td>
            <td><span class="badge ${shipment.status.toLowerCase()}">${shipment.status}</span></td>
            <td>${shipment.exception}</td>
            <td>
                ${shipment.status !== "On-Time" ? `<button onclick="mitigateIncident('${shipment.id}')">Reroute / Resolve</button>` : 'N/A'}
            </td>
        `;
        tableBody.appendChild(row);
    });

    // Update operational metric count
    const exceptionsCount = data.filter(s => s.status !== "On-Time").length;
    document.getElementById("total-exceptions").innerText = exceptionsCount;
}

function mitigateIncident(id) {
    alert(`[NOC Action Initiated]: Triggering ad-hoc carrier reroute protocol for Shipment ${id} to bypass target bottleneck.`);
    // In a real application, you would change the status in your array and re-render the table
}