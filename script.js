let students =
JSON.parse(localStorage.getItem("students")) || [];

function saveData(){
localStorage.setItem(
"students",
JSON.stringify(students)
);
}

function addStudent(){

const name =
document.getElementById("name").value;

const regno =
document.getElementById("regno").value;

const dept =
document.getElementById("dept").value;

const cgpa =
document.getElementById("cgpa").value;

if(!name || !regno || !dept || !cgpa){
alert("Fill all fields");
return;
}

students.push({
id:Date.now(),
name,
regno,
dept,
cgpa,
attendance: Math.floor(Math.random()*41)+60,
photo:"https://via.placeholder.com/60"
});

saveData();
displayStudents();

document.getElementById("name").value="";
document.getElementById("regno").value="";
document.getElementById("dept").value="";
document.getElementById("cgpa").value="";
}

function displayStudents(){

const table =
document.getElementById("studentTable");

table.innerHTML="";

students.forEach(student=>{

table.innerHTML += `
<tr>
<td><img src="${student.photo}" class="avatar"></td>
<td>${student.name}</td>
<td>${student.regno}</td>
<td>${student.dept}</td>
<td>${student.attendance}%</td>
<td>${student.cgpa}</td>
<td>
<button onclick="editStudent(${student.id})">
Edit
</button>

<button
class="delete-btn"
onclick="deleteStudent(${student.id})">
Delete
</button>
</td>
</tr>
`;

});

updateDashboard();
}

function deleteStudent(id){

students =
students.filter(
student => student.id !== id
);

saveData();
displayStudents();
}

function updateDashboard(){

document.getElementById(
"totalStudents"
).innerText = students.length;

let totalCgpa = 0;

students.forEach(student=>{
totalCgpa += Number(student.cgpa);
});

let avg =
students.length
?
(totalCgpa/students.length).toFixed(2)
:
0;

document.getElementById(
"avgCgpa"
).innerText = avg;

// Top Performer
let topper =
students.length > 0
?
students.reduce((max, student) =>
Number(student.cgpa) > Number(max.cgpa)
? student
: max
)
:
null;

document.getElementById(
"topper"
).innerText =
topper
?
topper.name
:
"-";

}

function searchStudent(){

let value =
document
.getElementById("search")
.value
.toLowerCase();

let rows =
document.querySelectorAll(
"#studentTable tr"
);

rows.forEach(row=>{

let text =
row.innerText.toLowerCase();

row.style.display =
text.includes(value)
? ""
: "none";

});

}

displayStudents();
function editStudent(id){

let student =
students.find(
s=>s.id===id
);

let newName =
prompt(
"Edit Name",
student.name
);

if(newName){

student.name = newName;

saveData();
displayStudents();

}

}

function filterDepartment(){

const dept =
document.getElementById(
"deptFilter"
).value;

const rows =
document.querySelectorAll(
"#studentTable tr"
);

rows.forEach(row=>{

if(dept==="all"){

row.style.display="";

}
else{

row.style.display =
row.innerText.includes(dept)
?
""
:
"none";

}

});

}
function exportCSV() {

    let csv =
    "Name,RegNo,Department,CGPA\n";

    students.forEach(student => {

        csv +=
        `${student.name},${student.regno},${student.dept},${student.cgpa}\n`;

    });

    const blob = new Blob([csv], {
        type: "text/csv"
    });

    const a =
    document.createElement("a");

    a.href =
    URL.createObjectURL(blob);

    a.download =
    "students.csv";

    a.click();
}