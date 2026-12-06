
document.addEventListener("DOMContentLoaded", function () {

    document.getElementById("addItemForm")
        .addEventListener("submit", function (e) {

            e.preventDefault();

            addItem();

        });

});


// Add Product
function addItem() {

    if (!currentRoomCode) {
        alert("Please join a room first");
        return;
    }

    let name = document.getElementById("productName").value.trim();

    let price = parseFloat(document.getElementById("productPrice").value);

    let quantity = parseInt(document.getElementById("productQuantity").value);

    if (!name || !Number.isFinite(price) || price <= 0 ||
        !Number.isInteger(quantity) || quantity <= 0) {

        alert("Please enter valid product details");
        return;

    }

    let rooms = getRooms();

    let room = rooms[currentRoomCode];

    let item = {

        id: Date.now().toString(),

        name: name,

        price: price,

        quantity: quantity,

        addedBy: getCurrentUser()

    };

    room.items.push(item);

    saveRooms(rooms);

    addActivity(getCurrentUser() + " added " + name);

    document.getElementById("addItemForm").reset();

    document.getElementById("productQuantity").value = 1;

    displayCart();

    displayActivities();

}


// Display Products
function displayCart() {

    if (!currentRoomCode) return;

    let rooms = getRooms();

    let room = rooms[currentRoomCode];

    let tbody = document.getElementById("cartTableBody");

    tbody.innerHTML = "";

    let total = 0;

    room.items.forEach(function (item) {

        let itemTotal = item.price * item.quantity;

        total += itemTotal;

        tbody.innerHTML += `

            <tr>

                <td>${escapeHTML(item.name)}</td>

                <td>₹${item.price.toFixed(2)}</td>

                <td>
                    <button class="btn btn-sm btn-secondary"
                        onclick="updateQuantity('${item.id}', -1)">
                        -
                    </button>

                    <span class="mx-2">${item.quantity}</span>

                    <button class="btn btn-sm btn-secondary"
                        onclick="updateQuantity('${item.id}', 1)">
                        +
                    </button>
                </td>

                <td>₹${itemTotal.toFixed(2)}</td>

                <td>${escapeHTML(item.addedBy)}</td>

                <td>
                    <button class="btn btn-danger btn-sm"
                        onclick="removeItem('${item.id}')">
                        Remove
                    </button>
                </td>

            </tr>

        `;

    });

    if (room.items.length === 0) {

        tbody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center">
                    No products in cart
                </td>
            </tr>
        `;

    }

    document.getElementById("grandTotal").innerText = total.toFixed(2);


// Update Dashboard Statistics

document.getElementById("totalItems").innerText =
    room.items.reduce(function (sum, item) {

        return sum + item.quantity;

    }, 0);


document.getElementById("dashboardTotal").innerText =
    total.toFixed(2);


}


// Update Quantity
function updateQuantity(id, change) {

    let rooms = getRooms();

    let room = rooms[currentRoomCode];

    let item = room.items.find(function (p) {

        return p.id === id;

    });

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {

        alert("Minimum quantity is 1");

        item.quantity = 1;

        return;

    }

    saveRooms(rooms);

    addActivity(getCurrentUser() +
        " updated quantity of " + item.name);

    displayCart();

    displayActivities();

}


// Remove Product
function removeItem(id) {

    let rooms = getRooms();

    let room = rooms[currentRoomCode];

    let item = room.items.find(function (p) {

        return p.id === id;

    });

    if (!item) return;

    if (!confirm("Are you sure you want to remove this item?")) {
        return;
    }

    room.items = room.items.filter(function (p) {

        return p.id !== id;

    });

    saveRooms(rooms);

    addActivity(getCurrentUser() +
        " removed " + item.name);

    displayCart();

    displayActivities();

}


// Prevent HTML injection in displayed text
function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function (char) {

        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"

        }[char];

    });

}
