const courses = [
  { name: "Small Business Finance", subject: "business", credits: 3, completed: true },
  { name: "Digital Marketing Basics", subject: "marketing", credits: 2, completed: false },
  { name: "Entrepreneurship 101", subject: "business", credits: 3, completed: true },
  { name: "Social Media Growth", subject: "marketing", credits: 2, completed: false }
];

const courseList = document.getElementById("course-list");
const filterButtons = document.querySelectorAll("#filter-buttons button");
const totalCredits = document.getElementById("total-credits");

function displayCourses(filter = "all") {
  courseList.innerHTML = "";
  const filtered = filter === "all" ? courses : courses.filter(c => c.subject === filter);
  
  filtered.forEach(course => {
    const div = document.createElement("div");
    div.classList.add("course");
    if (course.completed) div.classList.add("completed");
    div.textContent = `${course.name} (${course.credits} credits)`;
    courseList.appendChild(div);
  });

  const credits = filtered.reduce((sum, course) => sum + course.credits, 0);
  totalCredits.textContent = `Total Credits: ${credits}`;
}

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => displayCourses(btn.dataset.subject));
});

displayCourses();
