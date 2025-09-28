const testimonials = [
    {
        name: "Henry G",
        photoUrl: "https://plus.unsplash.com/premium_photo-1683121366070-5ceb7e007a97?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE0fHx8ZW58MHx8fHx8",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur blanditiis laboriosam culpa. Sint corporis ullam consequatur laborum impedit quisquam animi vitae consectetur tempore pariatur dolorem, asperiores sapiente, veniam doloribus deserunt?",
    },
    {
        name: "Alex S",
        photoUrl: "https://plus.unsplash.com/premium_photo-1689977807477-a579eda91fa2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDV8fHxlbnwwfHx8fHw%3D",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur blanditiis laboriosam culpa. Sint corporis ullam consequatur laborum impedit quisquam animi vitae consectetur tempore pariatur dolorem, asperiores sapiente, veniam doloribus deserunt?",
    },
    {
        name: "Franklin K",
        photoUrl: "https://plus.unsplash.com/premium_photo-1689629870780-5d0e655383e6?w=300&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEzfHx8ZW58MHx8fHx8",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur blanditiis laboriosam culpa. Sint corporis ullam consequatur laborum impedit quisquam animi vitae consectetur tempore pariatur dolorem, asperiores sapiente, veniam doloribus deserunt?",
    },
];

const imgEl = document.querySelector("img");
const textEl = document.querySelector(".text");
const usernameEl = document.querySelector(".username");
const testimonialContainer = document.querySelector(".testimonial-container");

// Background color mapping for usernames
const bgColorMap = {
    "Henry G": "red",
    "Alex S": "blue",
    "Franklin K": "green",
};

let idx = 0;

updateTestimonial();

function updateTestimonial() {
    const { name, photoUrl, text } = testimonials[idx];
    imgEl.src = photoUrl;
    textEl.innerText = text;
    usernameEl.innerText = name;

    // Set background color based on username
    testimonialContainer.style.backgroundColor = bgColorMap[name] || "slateblue"; // Default to slateblue if not found

    idx++;
    if (idx === testimonials.length) {
        idx = 0;
    }
    setTimeout(updateTestimonial, 3000);
}
