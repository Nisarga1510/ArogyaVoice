
const patientForm = document.getElementById("patientForm");
const appointmentForm = document.getElementById("appointmentForm");

const patientList = document.getElementById("patientList");
const appointmentList = document.getElementById("appointmentList");

const appointmentCount = document.getElementById("appointmentCount");

// Load previously saved demo data
let patients = JSON.parse(localStorage.getItem("arogyaPatients") || "[]");
let appointments = JSON.parse(localStorage.getItem("arogyaAppointments") || "[]");

// Save data
function savePatients() {
    localStorage.setItem("arogyaPatients", JSON.stringify(patients));
}

function saveAppointments() {
    localStorage.setItem("arogyaAppointments", JSON.stringify(appointments));
}

// Safely create table cells
function addCell(row, value) {
    const cell = document.createElement("td");
    cell.textContent = value;
    row.appendChild(cell);
}

// Display patients
function displayPatients() {
    patientList.replaceChildren();

    patients.forEach(patient => {
        const row = document.createElement("tr");

        addCell(row, patient.name);
        addCell(row, patient.age);
        addCell(row, patient.phone);
        addCell(row, patient.department);

        patientList.appendChild(row);
    });
}

// Display appointments
function displayAppointments() {
    appointmentList.replaceChildren();

    appointments.forEach(appointment => {
        const row = document.createElement("tr");

        addCell(row, appointment.name);
        addCell(row, appointment.department);
        addCell(row, appointment.date);
        addCell(row, appointment.time);

        appointmentList.appendChild(row);
    });

    appointmentCount.textContent = appointments.length;
}

// Register patient
patientForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const patient = {
        name: document.getElementById("patientName").value.trim(),
        age: document.getElementById("patientAge").value,
        phone: document.getElementById("patientPhone").value.trim(),
        department: document.getElementById("patientDepartment").value
    };

    if (!patient.name) {
        alert("Please enter patient name");
        return;
    }

    patients.push(patient);
    savePatients();
    displayPatients();

    // Fill appointment patient name automatically
    document.getElementById("appointmentName").value = patient.name;

    patientForm.reset();

    alert("Patient registered successfully!");
});

// Book appointment
appointmentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const appointment = {
        name: document.getElementById("appointmentName").value.trim(),
        department: document.getElementById("appointmentDepartment").value,
        date: document.getElementById("appointmentDate").value,
        time: document.getElementById("appointmentTime").value
    };

    appointments.push(appointment);

    saveAppointments();
    displayAppointments();

    appointmentForm.reset();

    alert("Appointment booked successfully!");
});

// Restore saved information after refresh
displayPatients();
displayAppointments();

// Voice demo
const voiceButton = document.getElementById("startVoice");
const voiceStatus = document.getElementById("voiceStatus");
const transcript = document.getElementById("transcript");

voiceButton.addEventListener("click", function() {

    const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        voiceStatus.textContent =
            "Speech recognition is not supported in this browser.";
        return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang =
        document.getElementById("voiceLanguage").value;

    recognition.interimResults = false;

    voiceStatus.textContent = "Listening...";

    recognition.onresult = function(event) {
        const spokenText = event.results[0][0].transcript;

        transcript.textContent = "You said: " + spokenText;

        voiceStatus.textContent =
            "Demo completed. A receptionist would handle your request.";
    };

    recognition.onerror = function() {
        voiceStatus.textContent =
            "Voice recognition failed. Please try again.";
    };

    recognition.onend = function() {
        voiceButton.disabled = false;
    };

    voiceButton.disabled = true;
    recognition.start();
});