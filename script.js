
function deleteTodo(button) {
    button.parentElement.remove();
}

function addTask() {
    let name = document.getElementById("name").value.trim();
    let frequency = document.getElementById("frequency").value.trim();
    let module = document.getElementById("module").value.trim();
    let department = document.getElementById("department").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let date = document.getElementById("date").value;
    let status = document.getElementById("status").value;

    if (!name) {
        alert("Task name required!");
        return;
    }

    let taskCard = document.createElement("div");
    taskCard.className = "task-card";

    taskCard.innerHTML = `
        <p><b>Name:</b> ${name}</p>
        <p><b>Frequency:</b> ${frequency}</p>
        <p><b>Module:</b> ${module}</p>
        <p><b>Department:</b> ${department}</p>
        <p><b>Subject:</b> ${subject}</p>
        <p><b>Date:</b> ${date}</p>
        <p><b>Status:</b> ${status}</p>

        <div class="btns">
            <button onclick="editTask(this)">Edit</button>
            <button onclick="deleteTask(this)">Delete</button>
        </div>
    `;

    document.getElementById("task-list").appendChild(taskCard);
    clearForm();
}

function clearForm() {
    document.getElementById("name").value = "";
    document.getElementById("frequency").value = "";
    document.getElementById("module").value = "";
    document.getElementById("department").value = "";
    document.getElementById("subject").value = "";
    document.getElementById("date").value = "";
    document.getElementById("status").value = "Pending";
}

function deleteTask(btn) {
    btn.parentElement.parentElement.remove();
}

function editTask(btn) {
    let card = btn.parentElement.parentElement;
    let values = card.getElementsByTagName("p");

    document.getElementById("name").value = values[0].innerText.replace("Name: ", "");
    document.getElementById("frequency").value = values[1].innerText.replace("Frequency: ", "");
    document.getElementById("module").value = values[2].innerText.replace("Module: ", "");
    document.getElementById("department").value = values[3].innerText.replace("Department: ", "");
    document.getElementById("subject").value = values[4].innerText.replace("Subject: ", "");
    document.getElementById("date").value = values[5].innerText.replace("Date: ", "");
    document.getElementById("status").value = values[6].innerText.replace("Status: ", "");

    card.remove();
}

function newTask() {
    clearForm();  // form ko empty karega
}

function exportExcel() {
    let cards = document.querySelectorAll(".task-card");

    if (cards.length === 0) {
        alert("Export karne ke liye koi task nahi hai!");
        return;
    }

    let csv = "Name,Frequency,Module,Department,Subject,Date,Status\n";

    cards.forEach(card => {
        let values = card.getElementsByTagName("p");

        let name = values[0].innerText.replace("Name: ", "");
        let frequency = values[1].innerText.replace("Frequency: ", "");
        let module = values[2].innerText.replace("Module: ", "");
        let department = values[3].innerText.replace("Department: ", "");
        let subject = values[4].innerText.replace("Subject: ", "");
        let date = values[5].innerText.replace("Date: ", "");
        let status = values[6].innerText.replace("Status: ", "");

        csv += `${name},${frequency},${module},${department},${subject},${date},${status}\n`;
    });

    let blob = new Blob([csv], { type: "text/csv" });
    let link = document.createElement("a");

    link.href = URL.createObjectURL(blob);
    link.download = "tasks.csv";  
    link.click();
}
