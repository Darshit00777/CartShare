
let currentRoomCode = null;

// Create a new room
function createRoom() {
    let roomName = document.getElementById("roomName").value.trim();

    if (roomName === "") {
        alert("Please enter room name");
        return;
    }

    let rooms = getRooms();

    // Generate unique room code
    let roomCode = "CART" + Math.floor(1000 + Math.random() * 9000);

    while (rooms[roomCode]) {
        roomCode = "CART" + Math.floor(1000 + Math.random() * 9000);
    }

    let username = getCurrentUser();

    rooms[roomCode] = {
        name: roomName,
        members: [username],
        items: [],
        activities: []
    };

    saveRooms(rooms);

    document.getElementById("roomName").value = "";

    openRoom(roomCode);
    addActivity("Created the room");
}

// Join an existing room
function joinRoom() {
    let roomCode = document.getElementById("joinRoomCode").value.trim().toUpperCase();

    if (roomCode === "") {
        alert("Please enter room code");
        return;
    }

    let rooms = getRooms();

    if (!rooms[roomCode]) {
        alert("Room not found!");
        return;
    }

    let username = getCurrentUser();

    if (!rooms[roomCode].members.includes(username)) {
        rooms[roomCode].members.push(username);
        saveRooms(rooms);
    }

    document.getElementById("joinRoomCode").value = "";

    openRoom(roomCode);
    addActivity("Joined the room");
}

// Open room
function openRoom(roomCode) {
    currentRoomCode = roomCode;

    let rooms = getRooms();
    let room = rooms[roomCode];

    document.getElementById("roomSection").style.display = "block";

    document.getElementById("currentRoomName").innerText = room.name;
    document.getElementById("currentRoomCode").innerText = roomCode;

    displayRoomMembers();
    displayCart();
    displayActivities();
}

// Display room members
function displayRoomMembers() {
    if (!currentRoomCode) return;

    let rooms = getRooms();
    let room = rooms[currentRoomCode];

    let memberHTML = "";

    room.members.forEach(function(member) {
        memberHTML += `
            <span class="badge bg-primary me-2 mb-2">
                ${escapeHTML(member)}
            </span>
        `;
    });

    document.getElementById("roomMembers").innerHTML = memberHTML;

    document.getElementById("totalMembers").innerText = room.members.length;
}

// Leave room
function leaveRoom() {
    if (!currentRoomCode) return;

    let username = getCurrentUser();
    let rooms = getRooms();

    if (rooms[currentRoomCode]) {
        rooms[currentRoomCode].members =
            rooms[currentRoomCode].members.filter(function(member) {
                return member !== username;
            });

        saveRooms(rooms);
    }

    currentRoomCode = null;

    document.getElementById("roomSection").style.display = "none";
}

// Copy room code
function copyRoomCode() {
    if (!currentRoomCode) return;

    navigator.clipboard.writeText(currentRoomCode)
        .then(function() {
            alert("Room code copied!");
        })
        .catch(function() {
            alert("Unable to copy room code");
        });
}
