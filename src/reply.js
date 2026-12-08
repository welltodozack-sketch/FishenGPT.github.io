function displayUser(message, parent) {
    var replyBox = document.createElement("div");
    replyBox.id = "userAppearBox";

    let reply = document.createElement("p");
    reply.id = "replyText";
    reply.textContent = message;

    replyBox.appendChild(reply);
    parent.appendChild(replyBox);
}

function reply(message, parent) {
    var replyBox = document.createElement("div");
    replyBox.id = "appearBox";

    let reply = document.createElement("p");
    reply.id = "replyText";

    if (60 > message.length && message.length > 30) {
        let choice = Math.floor(Math.random() * 3);
        if (choice == 0) {
            reply.textContent = "hmmmmmm.. mreow?"
        }
        else if (choice == 1){
            reply.textContent = "Mrow meow maw!"
        }
        else {
            reply.textContent = ":3c"
        }
    }
    else if (200 > message.length && message.length > 60) {
        let choice = Math.floor(Math.random() * 4);
        if (choice == 0) {
            reply.textContent = "Huh? Kitty dont understand.. :c"
        }
        else if (choice == 1){
            reply.textContent = "Smells Fishy! I like fishies :3"
        }
        else if (choice == 2){
            reply.textContent = "Kitty says yes!.. I thinks?"
        }
        else {
            reply.textContent = "Too long! I dont wanna read 3:"
        }
    }
    else if (message.length > 200) {
        reply.textContent = "MEOW MEOW MEOW!!!! SHUT UPP!!! TOO MANY WORDS!!!"
    }
    else {
        let choice = Math.floor(Math.random() * 2);
        if (choice == 0) {
            reply.textContent = "Meow.."
        }
        else {
            reply.textContent = "Mreow!"
        }
    }

    replyBox.appendChild(reply);
    parent.appendChild(replyBox);
    replyBox.scrollIntoView();
}

const returnTo = document.getElementById("textBox")

let inputArea = document.getElementById("inputArea")
inputArea.addEventListener("keypress", (e) => {
    
    if  (e.key == "Enter" && inputArea.value != "") {
        displayUser(inputArea.value, returnTo)
        reply(inputArea.value, returnTo);
        

        e.preventDefault();
        inputArea.value = "";
    }
    else if (e.key == "Enter" && inputArea.value == "") {
        e.preventDefault();
        inputArea.value = "";
    }

});