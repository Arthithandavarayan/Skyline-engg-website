document.addEventListener("DOMContentLoaded", () => {

    // Feedback submission
    const feedbackForm = document.getElementById("feedbackForm");
    if(feedbackForm){
        feedbackForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("fName").value;
            const feedback = document.getElementById("fMessage").value;
            if(name && feedback){
                const feedbackList = document.getElementById("feedbackList");
                const newFeedback = document.createElement("div");
                newFeedback.innerHTML = `<strong>${name}:</strong> <p>${feedback}</p>`;
                feedbackList.appendChild(newFeedback);
                feedbackForm.reset();
                alert("Feedback submitted successfully!");
            } else {
                alert("Please fill in all fields!");
            }
        });
    }

    // Simple Contact Form Validation
    const contactForm = document.getElementById("contactForm");
    if(contactForm){
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Thank you for contacting us!");
            contactForm.reset();
        });
    }

    // Register Form Validation
    const registerForm = document.getElementById("registerForm");
    if(registerForm){
        registerForm.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Registration Successful!");
            registerForm.reset();
        });
    }

    // Course Search Filter
    const courseSearch = document.getElementById("courseSearch");
    if(courseSearch){
        courseSearch.addEventListener("keyup", () => {
            const filter = courseSearch.value.toUpperCase();
            const table = document.getElementById("coursesTable");
            const tr = table.getElementsByTagName("tr");
            for(let i=1; i<tr.length; i++){
                let td = tr[i].getElementsByTagName("td")[0];
                if(td){
                    let txtValue = td.textContent || td.innerText;
                    tr[i].style.display = txtValue.toUpperCase().indexOf(filter) > -1 ? "" : "none";
                }
            }
        });
    }

    // Simple Home Page Image Gallery Animation
    const images = document.querySelectorAll(".home-images div");
    images.forEach(img => {
        img.addEventListener("mouseover", () => {
            img.style.transform = "scale(1.05) translateY(-5px)";
        });
        img.addEventListener("mouseout", () => {
            img.style.transform = "scale(1) translateY(0)";
        });
    });
});

const courseSearch = document.getElementById("courseSearch");
const coursesList = document.getElementById("coursesList");
if(courseSearch){
    courseSearch.addEventListener("keyup", () => {
        const filter = courseSearch.value.toUpperCase();
        const courses = coursesList.getElementsByClassName("course-item");
        for(let i=0; i<courses.length; i++){
            const title = courses[i].getElementsByTagName("h3")[0].innerText;
            courses[i].style.display = title.toUpperCase().includes(filter) ? "" : "none";
        }
    });
}

