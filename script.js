
// const nameInp = document.getElementById("name")
// const emailInp = document.getElementById("email")
// const ageInp = document.getElementById("age")
// const cityInp = document.getElementById("city")
// const hobbyInp = document.getElementById("hobby") ====== in sb ko krny ka aik asan treeqa bhi hai

const inputs = document.querySelectorAll("input");

const btn = document.querySelector("button");
const display = document.querySelector(".display-box");


let tasks  = JSON.parse(localStorage.getItem("tasks")) || [];


btn.addEventListener("click", () => {
 
    // const newTasks = {
    //     name: nameInp.value,
    //     email: emailInp.value,
    //     age: ageInp.value,
    //     city: cityInp.value,
    //     hobby: hobbyInp.value,
    // }

    const obj = {}

    inputs.forEach(inp => {
        obj[inp.name] = inp.value
    })

    tasks.push(obj)

    // tasks.push(newTasks); ==== dusry treeqy k liye ho ga use.

    localStorage.setItem("tasks", JSON.stringify(tasks));

    
    handleDisplay();
});

const handleDisplay = () => {
    display.innerHTML = "";

    tasks.map((task,idx) => {
        display.innerHTML += `
            <h3>Your Data</h3>   
             <P><strong>Name:</strong> ${task.name}</P> <br>
             <P><strong>E-mail:</strong> ${task.email}</P> <br>
             <P><strong>Age:</strong> ${task.age}</P> <br>
             <P><strong>City:</strong> ${task.city}</P> <br>
             <P><strong>Hobby:</strong> ${task.hobby}</P> <br>
             <button onclick="deleteTasks(${idx})">Delete</button>
        `;
    });
};

handleDisplay();

function deleteTasks (idx){
    tasks.splice(idx, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    handleDisplay();
}



// =============== ye sb dusry treeeqy k liye use hon gy inner Html k andr

// <P><strong>Name:</strong> ${task.name}</P> <br>
// <P><strong>E-mail:</strong> ${task.email}</P> <br>
// <P><strong>Age:</strong> ${task.age}</P> <br>
// <P><strong>City:</strong> ${task.city}</P> <br>
// <P><strong>Hobby:</strong> ${task.hobby}</P> <br></br>