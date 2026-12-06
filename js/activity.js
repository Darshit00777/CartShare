
function addActivity(message) {

    let rooms = getRooms();

    if (!currentRoomCode || !rooms[currentRoomCode]) {
        return;
    }

    let room = rooms[currentRoomCode];

    if (!room.activities) {
        room.activities = [];
    }

    room.activities.unshift({

        message: message,

        user: getCurrentUser(),

        time: new Date().toLocaleString()

    });

    saveRooms(rooms);

}


// Display Activities
function displayActivities() {

    if (!currentRoomCode) return;

    let rooms = getRooms();

    let room = rooms[currentRoomCode];

    let activityDiv = document.getElementById("activitySection");

    activityDiv.innerHTML = "";

    if (!room.activities || room.activities.length === 0) {

        activityDiv.innerHTML = "<p>No activities yet</p>";

        return;

    }

    room.activities.forEach(function (activity) {

        activityDiv.innerHTML += `

            <div class="border rounded p-2 mb-2">

                <p class="mb-1">
                    ${escapeHTML(activity.message)}
                </p>

                <small class="text-muted">
                    ${escapeHTML(activity.time)}
                </small>

            </div>

        `;

    });

}
