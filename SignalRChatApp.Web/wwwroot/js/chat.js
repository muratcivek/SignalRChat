

const connection = new signalR.HubConnectionBuilder()
    .withUrl("/chatHub")
    .build();

connection.start().then(function () {
    console.log("Bağlantı başarılı.");
});

connection.on("ReceiveMessage", function (user, message) {
    const li = document.createElement("li");

    li.textContent = `${user} : ${message}`;

    document.getElementById("messageList").appendChild(li);
});

document.getElementById("sendButton").addEventListener("click", function () {
    const user = document.getElementById("userInput").value;
    const message = document.getElementById("messageInput").value;

    connection.invoke("SendMessage", user, message).catch(function (err) {
        console.error(err);
    });
});