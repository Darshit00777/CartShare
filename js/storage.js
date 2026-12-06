
function getRooms() {

    let rooms = localStorage.getItem("cartshare_rooms");

    return rooms ? JSON.parse(rooms) : {};

}


function saveRooms(rooms) {

    localStorage.setItem("cartshare_rooms", JSON.stringify(rooms));

}


function getCurrentUser() {

    return sessionStorage.getItem("cartshare_user");

}


// Listen for changes made by other browser tabs
window.addEventListener("storage", function (event) {

    if (event.key === "cartshare_rooms") {

        if (currentRoomCode) {

            let rooms = getRooms();

            if (rooms[currentRoomCode]) {

                displayRoomMembers();

                displayCart();

                displayActivities();

            } else {

                alert("This room is no longer available.");

                leaveRoom();

            }

        }

    }

});
