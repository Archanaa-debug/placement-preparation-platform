/* ==========================
REGISTER STUDENT
========================== */

async function registerStudent() {

const student = {
name:
document.getElementById("name")?.value.trim(),

email:
document.getElementById("email")?.value.trim(),

phone:
document.getElementById("phone")?.value.trim(),

skills:
document.getElementById("skills")?.value.trim(),

dept:
document.getElementById("dept")?.value
};

if (
!student.name ||
!student.email ||
!student.phone ||
!student.skills ||
!student.dept
){
alert("Please fill all fields");
return;
}

try{

const res =
await fetch(
"http://localhost:3000/register",
{
method:"POST",

headers:{
"Content-Type":
"application/json"
},

body:
JSON.stringify(student)
}
);

const data =
await res.json();

if(data.message){

alert(data.message);

document.getElementById("name").value="";
document.getElementById("email").value="";
document.getElementById("phone").value="";
document.getElementById("skills").value="";
document.getElementById("dept").selectedIndex=0;

}
else{

alert(
data.error
||
"Registration Failed"
);

}

}
catch(err){

alert(
"Server Error: "
+
err.message
);

}

}



/* ==========================
LOAD STUDENTS
========================== */

async function loadStudents(){

const container =
document.getElementById(
"studentList"
);

if(!container)
return;

try{

const res =
await fetch(
"http://localhost:3000/students"
);

const students =
await res.json();

container.innerHTML="";

if(
students.length===0
){

container.innerHTML=
"<h2>No students found</h2>";

return;

}

students.forEach(
(student)=>{

container.innerHTML+=`

<div class="card">

<h3>
${student.name}
</h3>

<p>
Email:
${student.email}
</p>

<p>
Phone:
${student.phone}
</p>

<p>
Skills:
${student.skills}
</p>

<p>
Department:
${student.dept}
</p>

<button
onclick=
"deleteStudent(
'${student._id}'
)">
Delete
</button>

</div>

`;

}
);

}
catch(err){

container.innerHTML=
`
<h2>
Cannot connect to server
</h2>
`;

console.log(err);

}

}



/* ==========================
DELETE STUDENT
========================== */

async function deleteStudent(id){

const ok =
confirm(
"Delete student?"
);

if(!ok)
return;

try{

await fetch(
`http://localhost:3000/students/${id}`,
{
method:
"DELETE"
}
);

loadStudents();

}
catch(err){

alert(
"Delete Failed"
);

}

}



/* ==========================
OPEN CODING WEBSITE
========================== */

function openSite(site){

const links={

leetcode:
"https://leetcode.com",

hackerrank:
"https://hackerrank.com",

codechef:
"https://codechef.com",

codeforces:
"https://codeforces.com",

atcoder:
"https://atcoder.jp",

gfg:
"https://geeksforgeeks.org"

};

window.open(
links[site],
"_blank"
);

}
/* ==========================
ROADMAP
========================== */

function showRoadmap(){

const domain=
document.getElementById(
"domain"
).value;

const output=
document.getElementById(
"roadmap"
);

if(!domain){

output.innerHTML=
"Select department";

return;

}

const plans={

CSE:
`
1. C Programming
<br>
2. C++
<br>
3. DSA
<br>
4. DBMS
<br>
5. OS
<br>
6. CN
<br>
7. Projects
`,

AIML:
`
1. Python
<br>
2. Statistics
<br>
3. Machine Learning
<br>
4. Deep Learning
<br>
5. Projects
`,

ECE:
`
1. C
<br>
2. Networks
<br>
3. Embedded
<br>
4. Aptitude
`,

IT:
`
1. Web Development
<br>
2. DBMS
<br>
3. DSA
`
};

output.innerHTML=
plans[domain];

}
/* ==========================
DAILY TEST
========================== */

function check(){

let score=0;

const q1=
document.querySelector(
'input[name="q1"]:checked'
);

const q2=
document.querySelector(
'input[name="q2"]:checked'
);

const q3=
document.querySelector(
'input[name="q3"]:checked'
);

if(q1?.value==="a")
score++;

if(q2?.value==="a")
score++;

if(q3?.value==="a")
score++;

document.getElementById(
"result"
).innerHTML=

`Score: ${score}/3`;

localStorage.setItem(
"testScore",
score
);

}
/* ==========================
MOCK INTERVIEW
========================== */

function evaluate(){

const answer=
document.getElementById(
"answer"
).value
.trim();

const feedback=
document.getElementById(
"feedback"
);

if(
answer.length<
20
){

feedback.innerHTML=
"Write a more detailed answer";

return;

}

if(
answer.length<
80
){

feedback.innerHTML=
"Good start — try adding skills and achievements";

return;

}

feedback.innerHTML=
"Excellent response ✔";

localStorage.setItem(
"interviewAnswer",
answer
);

}
/* ==========================
STUDY NOTES
========================== */

function show(topic){

const notes={

HTML:
`
HTML
→ Structure of webpage
→ Tags
→ Forms
→ Semantic elements
`,

CSS:
`
CSS
→ Selectors
→ Flexbox
→ Grid
→ Responsive design
`,

JavaScript:
`
JavaScript
→ Variables
→ Functions
→ DOM
→ Async/Await
`,

DBMS:
`
DBMS
→ SQL
→ Normalization
→ Keys
→ Transactions
`,

DSA:
`
DSA
→ Arrays
→ Linked List
→ Stack
→ Queue
→ Trees
`
};

document.getElementById(
"notes"
).innerHTML=

notes[topic];

}
/* ==========================
PROGRESS
========================== */

function loadProgress(){

const completed=

localStorage.getItem(
"completedTopics"
)
||
0;

const score=

localStorage.getItem(
"testScore"
)
||
0;

document.getElementById(
"topics"
).innerHTML=

`
Completed Topics:
${completed}
`;

document.getElementById(
"tests"
).innerHTML=

`
Tests Attempted:
1
`;

document.getElementById(
"score"
).innerHTML=

`
Latest Score:
${score}/3
`;

}
/* ==========================
RESUME BUILDER
========================== */

function buildResume(){

const student=
document.getElementById(
"student"
).value.trim();

const skills=
document.getElementById(
"skills"
).value.trim();

const projects=
document.getElementById(
"projects"
).value.trim();

if(
!student||
!skills||
!projects
){

alert(
"Fill all fields"
);

return;

}

document.getElementById(
"resume"
).innerHTML=

`

<h2>
${student}
</h2>

<p>

Skills:
<br>

${skills}

</p>

<p>

Projects:
<br>

${projects}

</p>

`;

localStorage.setItem(
"resumeName",
student
);

}
/* ==========================
REMINDER
========================== */

function saveReminder(){

const task=
document
.getElementById(
"task"
)
.value
.trim();

if(
!task
){

alert(
"Enter reminder"
);

return;

}

localStorage.setItem(
"studyReminder",
task
);

showReminder();

document.getElementById(
"task"
).value="";

}



function showReminder(){

const display=
document.getElementById(
"display"
);

if(
!display
)
return;

const task=
localStorage.getItem(
"studyReminder"
);

display.innerHTML=

task
?

`
<h2>
Reminder
</h2>

<p>
${task}
</p>
`

:

"No reminder saved";

}
/* ==========================
COURSES
========================== */

function complete(){

const checks=
document.querySelectorAll(
'input[type="checkbox"]'
);

let count=0;

checks.forEach(
x=>{

if(
x.checked
){

count++;

}

}
);

localStorage.setItem(
"completedTopics",
count
);

document.getElementById(
"progress"
).innerHTML=

`
Completed Topics:
${count}
`;

}



function restoreTopics(){

const progress=
document.getElementById(
"progress"
);

if(
!progress
)
return;

const count=
localStorage.getItem(
"completedTopics"
)
||
0;

progress.innerHTML=

`
Completed Topics:
${count}
`;

}