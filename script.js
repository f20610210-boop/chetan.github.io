function showMessage() {
    alert("Welcome to EduMaster Pro! Start your learning journey today.");
}

function scrollToCourses() {
    document.getElementById("courses").scrollIntoView({
        behavior: "smooth"
    });
}

function enrollCourse(courseName) {
    alert("You enrolled in " + courseName + " course successfully!");
}

// Contact Form
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Message sent successfully!");

    contactForm.reset();
});