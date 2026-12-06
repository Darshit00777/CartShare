
function generateReceipt() {

    if (!currentRoomCode) {

        alert("Please join a room first");

        return;

    }

    let rooms = getRooms();

    let room = rooms[currentRoomCode];

    if (!room || room.items.length === 0) {

        alert("Your shopping cart is empty!");

        return;

    }


    // Room Information

    document.getElementById("receiptRoomName").innerText =
        room.name;

    document.getElementById("receiptRoomCode").innerText =
        currentRoomCode;

    document.getElementById("receiptDate").innerText =
        new Date().toLocaleString();

    document.getElementById("receiptUser").innerText =
        getCurrentUser();


    // Product Details

    let tbody = document.getElementById("receiptTableBody");

    tbody.innerHTML = "";

    let grandTotal = 0;


    room.items.forEach(function (item) {

        let amount = item.price * item.quantity;

        grandTotal += amount;

        tbody.innerHTML += `

            <tr>

                <td>${escapeHTML(item.name)}</td>

                <td>₹${item.price.toFixed(2)}</td>

                <td>${item.quantity}</td>

                <td>₹${amount.toFixed(2)}</td>

                <td>${escapeHTML(item.addedBy)}</td>

            </tr>

        `;

    });


    // Grand Total

    document.getElementById("receiptTotal").innerText =
        grandTotal.toFixed(2);


    // Show Receipt

    document.getElementById("receiptSection").style.display =
        "block";

    document.getElementById("receiptSection")
        .scrollIntoView({ behavior: "smooth" });

}


// Print Receipt

function printReceipt() {

    window.print();

}


// Close Receipt

function closeReceipt() {

    document.getElementById("receiptSection").style.display =
        "none";

}
