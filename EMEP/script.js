document.addEventListener("DOMContentLoaded", () => {
    loadEvents(); // Load saved events when the page loads
});

// Show event creation form
function showEventForm() {
    document.getElementById("eventForm").style.display = "block";
}

// Add a new event
function addEvent() {
    const name = document.getElementById("eventName").value;
    const date = document.getElementById("eventDate").value;
    const time = document.getElementById("eventTime").value;
    const location = document.getElementById("eventLocation").value;
    const description = document.getElementById("eventDescription").value;

    if (!name || !date || !time || !location) {
        alert("Please fill all fields.");
        return;
    }

    const newEvent = { name, date, time, location, description };
    let events = JSON.parse(localStorage.getItem("events")) || [];
    events.push(newEvent);
    localStorage.setItem("events", JSON.stringify(events));

    document.getElementById("eventForm").reset();
    document.getElementById("eventForm").style.display = "none";

    loadEvents();
}

// Load and display events
function loadEvents() {
    const eventsContainer = document.getElementById("eventsContainer");
    eventsContainer.innerHTML = ""; // Clear previous events

    let events = JSON.parse(localStorage.getItem("events")) || [];

    events.forEach((event, index) => {
        let eventItem = document.createElement("li");
        eventItem.innerHTML = `
            <strong>${event.name}</strong> - ${event.date} at ${event.time} <br>
            📍 ${event.location} <br>
            <em>${event.description}</em>
            <button onclick="deleteEvent(${index})">🗑 Delete</button>
        `;
        eventsContainer.appendChild(eventItem);
    });
}

// Delete an event
function deleteEvent(category, index) {
    let events = JSON.parse(localStorage.getItem("events")) || { "Seminars": [], "Workshops": [], "Talk Events": [] };

    // Confirm deletion
    if (confirm("Are you sure you want to delete this event?")) {
        events[category].splice(index, 1); // Remove the event from the array
        localStorage.setItem("events", JSON.stringify(events)); // Save the updated list
        loadEvents(); // Refresh the displayed events
    }
}

