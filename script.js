const button = document.getElementById("special-button");

const message = document.getElementById("special-message");

button.addEventListener("click", function () {
    message.textContent = "Today's Special: Blueberry Muffins — $2!";
});
document.getElementById("year").textContent =
    new Date().getFullYear();