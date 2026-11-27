// ===== Academic Advising Portal - JavaScript =====

// ---------- Dark / light theme ----------
// Called by the theme button in the header on every page
function toggleTheme() {
    let button = document.getElementById("themeBtn");

    if (document.body.className === "light") {
        document.body.className = "";        // back to dark
        button.innerHTML = "Light";
    } else {
        document.body.className = "light";   // CSS body.light colours
        button.innerHTML = "Dark";
    }
}


// ---------- Booking ----------
// Global arrays (shared by all functions below)
let appointments = [];   // appointment objects
let rows = [];           // table rows as HTML strings
let bookedSlots = [];    // "advisor|date|time" to stop double booking

// Arrow function: makes a booking ID like ADV-101
const makeId = (number) => "ADV-" + (100 + number);

// Shows a coloured message box under the form
function showMessage(type, text) {
    let box = document.getElementById("message");
    box.className = type;      // "success" or "error" (CSS classes)
    box.innerHTML = text;
}

// Redraws the "My Appointments" table and the counter
function refreshTable() {
    if (appointments.length === 0) {
        document.getElementById("appointmentRows").innerHTML =
            "<tr><td colspan='4' class='empty'>No appointments yet.</td></tr>";
    } else {
        document.getElementById("appointmentRows").innerHTML = rows.join("");
    }
    document.getElementById("count").innerHTML = appointments.length;
}

// Called when the "Book Appointment" button is clicked
function bookAppointment() {
    // 1. Read the form values
    let name = document.getElementById("studentName").value.trim();
    let regNo = document.getElementById("regNo").value.trim();
    let advisor = document.getElementById("advisor").value;
    let date = document.getElementById("apptDate").value;
    let time = document.getElementById("apptTime").value;
    let reason = document.getElementById("reason").value;

    // 2. Check the values
    if (name === "" || regNo === "" || advisor === "" || date === "" || time === "") {
        showMessage("error", "Please fill all the fields.");
        return;
    }

    if (regNo.length !== 8 || isNaN(regNo)) {
        showMessage("error", "Registration number must be exactly 8 digits.");
        return;
    }

    if (time < "09:00" || time > "17:00") {
        showMessage("error", "Advisors are available only between 09:00 and 17:00.");
        return;
    }

    // 3. Stop two bookings for the same advisor, date and time
    let slot = advisor + "|" + date + "|" + time;
    if (bookedSlots.includes(slot)) {
        showMessage("error", advisor + " is already booked at this time. Please pick another time.");
        return;
    }

    // 4. Save the appointment as an object
    let appointment = {
        id: makeId(appointments.length + 1),
        name: name,
        advisor: advisor,
        date: date,
        time: time,
        reason: reason
    };
    appointments.push(appointment);
    bookedSlots.push(slot);
    rows.push("<tr><td>" + appointment.id + "</td><td>" + appointment.advisor +
        "</td><td>" + appointment.date + "</td><td>" + appointment.time + "</td></tr>");

    // 5. Update the page
    refreshTable();
    showMessage("success", "<strong>Booked!</strong> Your ID is " + appointment.id +
        ". " + appointment.name + ", meet " + appointment.advisor + " on " +
        appointment.date + " at " + appointment.time + " (" + appointment.reason + ").");
}

// Called when the "Cancel Last Booking" button is clicked
function cancelLast() {
    if (appointments.length === 0) {
        showMessage("error", "There is no booking to cancel.");
        return;
    }

    let removed = appointments.pop();   // pop() removes the last item
    rows.pop();
    bookedSlots.pop();

    refreshTable();
    showMessage("success", "Booking " + removed.id + " has been cancelled.");
}
