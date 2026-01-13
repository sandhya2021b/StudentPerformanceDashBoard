let students = JSON.parse(localStorage.getItem("students")) || [];

// Save to localStorage
function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

// Calculate grade based on average
function calculateGrade(avg) {
    if (avg >= 90) return "A+";
    if (avg >= 75) return "A";
    if (avg >= 60) return "B";
    if (avg >= 40) return "C";
    return "F";
}

// Display students using map
function displayStudents() {
    const list = document.getElementById("studentList");
    list.innerHTML = "";

    students.map(stu => {
    const total = stu.marks.reduce((sum, m) => sum + m, 0);
    const avg = total / stu.marks.length;
    const grade = calculateGrade(avg);

    const div = document.createElement("div");
    div.className = "student";
    div.innerHTML = `
        <strong>${stu.name}</strong>  
        Marks: [${stu.marks.join(", ")}]  
        Total: ${total}, Average: ${avg.toFixed(2)}, Grade: ${grade}  
        <button onclick="deleteStudent(${stu.id})">Delete</button>
        <button onclick="editStudent(${stu.id})">Edit</button>
    `;
    list.appendChild(div);
    });
}

// Add student
function addStudent() {
    const name = document.getElementById("name").value;
    const marks = document.getElementById("marks").value.split(",").map(Number);

    const newStudent = { id: Date.now(), name, marks };
    students = [...students, newStudent]; // spread operator
    saveStudents();
    displayStudents();
    document.getElementById("studentForm").reset();
}

// Delete student
function deleteStudent(id) {
    students = students.filter(stu => stu.id !== id);
    saveStudents();
    displayStudents();
}

// Edit student
function editStudent(id) {
    const stu = students.find(s => s.id === id);
    document.getElementById("name").value = stu.name;
    document.getElementById("marks").value = stu.marks.join(",");
    deleteStudent(id); // remove old
}

// Simulate async data loading
function fetchDummyStudents() {
    return new Promise(resolve => {
    setTimeout(() => {
        resolve([
        { id: 201, name: "Alice", marks: [85, 90, 78] },
        { id: 202, name: "Bob", marks: [60, 70, 65] }
        ]);
    }, 1000);
    });
}

// Load dummy data
fetchDummyStudents().then(data => {
    students = [...students, ...data];
    saveStudents();
    displayStudents();
});

// Initial display
displayStudents();