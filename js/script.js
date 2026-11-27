// ===== Academic Advising Portal - booking logic =====

// Switch between dark and light theme (button in the header)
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

// Global array to store all booked appointments
let appointments = [];
let rows = [];

// Arrow function: makes a booking ID like ADV-101
const makeId = (number) => "ADV-" + (100 + number);

// Called when the "Book Appointment" button is clicked
function bookAppointment() {
    // 1. Read the form values
    let name = document.getElementById("studentName").value.trim();
    let regNo = document.getElementById("regNo").value.trim();
    let advisor = document.getElementById("advisor").value;
    let date = document.getElementById("apptDate").value;
    let time = document.getElementById("apptTime").value;
    let reason = document.getElementById("reason").value;
    let message = document.getElementById("message");

    // 2. Check the values
    if (name === "" || regNo === "" || advisor === "" || date === "" || time === "") {
        message.className = "error";
        message.innerHTML = "Please fill all the fields.";
        return;
    }

    if (regNo.length !== 8 || isNaN(regNo)) {
        message.className = "error";
        message.innerHTML = "Registration number must be 8 digits.";
        return;
    }

    // 3. Save the appointment as an object
    let appointment = {
        id: makeId(appointments.length + 1),
        name: name,
        advisor: advisor,
        date: date,
        time: time,
        reason: reason
    };
    appointments.push(appointment);

    // 4. Add a new row to the table
    rows.push("<tr><td>" + appointment.id + "</td><td>" + appointment.name +
        "</td><td>" + appointment.advisor + "</td><td>" + appointment.date +
        "</td><td>" + appointment.time + "</td></tr>");
    document.getElementById("appointmentRows").innerHTML = rows.join("");

    // 5. Show the confirmation
    message.className = "success";
    message.innerHTML = "Booked! Your ID is " + appointment.id + " with " +
        appointment.advisor + " on " + appointment.date + " at " + appointment.time + ".";
}
