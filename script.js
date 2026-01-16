// FORM VALIDATION
document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let msg = document.getElementById("message").value;
    let error = document.getElementById("error");

    if(name === "" || email === "" || msg === ""){
        error.innerText = "All fields are required!";
        return;
    }

    let pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if(!email.match(pattern)){
        error.innerText = "Invalid email format!";
        return;
    }

    error.innerText = "Form submitted successfully!";
});

// TODO LIST
function addTask(){
    let input = document.getElementById("taskInput");
    let list = document.getElementById("taskList");

    if(input.value.trim() === "") return;

    let li = document.createElement("li");
    li.innerText = input.value;

    li.style.marginTop = "10px";
    li.style.cursor = "pointer";

    // Delete task when selected (clicked)
    li.onclick = function(){
        this.remove();
    }

    list.appendChild(li);
    input.value = "";
}