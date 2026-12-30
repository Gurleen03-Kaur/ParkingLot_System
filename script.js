let parkingTotal = 0;
let parkingDiscount = 0;
let duration = 0;
let vehicleNumber = "";
let vehicleType = "";
let entryValue = "";
let exitValue = "";
function calculateParking() {
    vehicleNumber = document.getElementById("vehicleNumber").value;
    let rate = Number(document.getElementById("vehicleType").value);
    vehicleType = document.getElementById("vehicleType").selectedOptions[0].text;
    entryValue = document.getElementById("entryTime").value;
    exitValue = document.getElementById("exitTime").value;
    let entry = new Date(entryValue);
    let exit = new Date(exitValue);
    if (!vehicleNumber || !entryValue || !exitValue || isNaN(entry) || isNaN(exit) || exit <= entry) {
        alert("Enter valid vehicle details and times");
        return;
    }
    duration = (exit - entry) / (1000 * 60 * 60);
    let amount = duration * rate;
    parkingDiscount = 0;
    if (duration > 5) {
        parkingDiscount = amount * 0.10;
        amount = amount - parkingDiscount;
    }
    parkingTotal = amount;
    document.getElementById("result").innerHTML =
        "<h2>Parking Details</h2>" +
        "<p>Vehicle: " + vehicleNumber + "</p>" +
        "<p>Duration: " + duration.toFixed(2) + " hours</p>" +
        "<p>Parking Discount: Rs." + parkingDiscount.toFixed(2) + "</p>" +
        "<p>Parking Amount: Rs." + parkingTotal.toFixed(2) + "</p>";
}
function calculateServices() {
    let services = [
        {id: "carWash", qty: "carQty", name: "Car Wash"},
        {id: "bikeWash", qty: "bikeQty", name: "Bike Wash"},
        {id: "oilChange", qty: "oilQty", name: "Oil Change"},
        {id: "tireCheck", qty: "tireQty", name: "Tire Check"}
    ];
    let total = 0;
    let count = 0;
    let details = "";
    services.forEach(service => {
        let checkbox = document.getElementById(service.id);
        if (checkbox.checked) {
            let quantity = Number(document.getElementById(service.qty).value);
            let price = Number(checkbox.value);
            if (!Number.isInteger(quantity) || quantity < 1) {
                throw new Error("Enter valid service quantities");
            }
            let amount = price * quantity;
            total += amount;
            count++;
            details += "<tr><td>" + service.name +
                "</td><td>" + quantity +
                "</td><td>Rs." + amount.toFixed(2) + "</td></tr>";
        }
    });
    let discount = 0;
    if (count > 2) {
        discount = total * 0.05;
    }
    return {
        total: total - discount,
        discount: discount,
        details: details
    };
}
function generateInvoice() {
    if (!parkingTotal || !vehicleNumber || !entryValue || !exitValue) {
        alert("Calculate parking first");
        return;
    }
    let serviceData;
    try {
        serviceData = calculateServices();
    } catch (error) {
        alert(error.message);
        return;
    }
    let servicesTotal = serviceData.total;
    let subtotal = parkingTotal + servicesTotal;
    let tax = subtotal * 0.08;
    let serviceCharge = 20;
    let grandTotal = subtotal + tax + serviceCharge;
    let invoiceId = "INV" + Date.now();
    document.getElementById("result").innerHTML = `
        <h2>Parking Invoice</h2>
        <p><b>Invoice ID:</b> ${invoiceId}</p>
        <h3>Vehicle Details</h3>
        <p>Vehicle Number: ${vehicleNumber}</p>
        <p>Vehicle Type: ${vehicleType}</p>
        <p>Entry Time: ${new Date(entryValue)}</p>
        <p>Exit Time: ${new Date(exitValue)}</p>
        <p>Duration: ${duration.toFixed(2)} hours</p>
        <h3>Parking Details</h3>
        <table>
            <tr><th>Description</th><th>Amount</th></tr>
            <tr><td>Parking Charges</td><td>Rs.${(parkingTotal + parkingDiscount).toFixed(2)}</td></tr>
            <tr><td>Discount (10% if applicable)</td><td>Rs.${parkingDiscount.toFixed(2)}</td></tr>
            <tr><td>Final Parking Amount</td><td>Rs.${parkingTotal.toFixed(2)}</td></tr>
        </table>
        <h3>Extra Services</h3>
        <table>
            <tr><th>Service</th><th>Quantity</th><th>Amount</th></tr>
            ${serviceData.details || "<tr><td colspan='3'>No services selected</td></tr>"}
        </table>
        <p>Service Discount: Rs.${serviceData.discount.toFixed(2)}</p>
        <p>Services Total: Rs.${servicesTotal.toFixed(2)}</p>
        <h3>Final Calculation</h3>
        <p>Subtotal: Rs.${subtotal.toFixed(2)}</p>
        <p>Tax (8%): Rs.${tax.toFixed(2)}</p>
        <p>Service Charge: Rs.${serviceCharge.toFixed(2)}</p>
        <h2 class="total">Grand Total: Rs.${grandTotal.toFixed(2)}</h2>
        <button onclick="window.print()">Print Invoice</button>
    `;
}
