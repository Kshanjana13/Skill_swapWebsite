// REGISTER FUNCTION
function registerUser() {

let name = document.getElementById("name").value;

if(name == ""){
alert("Please enter your name");
return;
}

alert("Welcome " + name + "! Profile created successfully.");
window.location.href = "dashboard.html";

}


// SAVE CHANGES
function saveChanges(){

alert("Skills updated successfully!");
window.location.href = "dashboard.html";

}


// CHAT MESSAGE
function sendMessage(){

let input = document.getElementById("messageInput");
let message = input.value;

if(message == ""){
alert("Please type a message");
return;
}

let chat = document.getElementById("chatMessages");

let msg = document.createElement("div");
msg.className = "chat-right";
msg.innerText = "You: " + message;

chat.appendChild(msg);

input.value = "";

}


// PAGE LOAD
window.onload = function(){
console.log("SkillSwap Loaded");
}