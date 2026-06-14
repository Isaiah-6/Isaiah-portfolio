// Replace with your EmailJS Public Key
emailjs.init("3T6i9MQChsOqj5Unq");

const form = document.getElementById("contact-form");
const status = document.getElementById("status");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    emailjs.sendForm(
        "service_sutwd6o",
        "template_l3aynpc",
        "#contact-form"
    )
    .then(() => {
        status.textContent = "Message sent successfully!";
        form.reset();
    })
    .catch((error) => {
        status.textContent = "Failed to send message.";
        console.error(error);
    });
});