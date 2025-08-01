// Example: Dynamically update progress or load course data
const courses = [
  { title: "JavaScript Basics", progress: 60 },
  { title: "React Fundamentals", progress: 30 },
];

// Dynamically populate progress
function loadProgress() {
  const container = document.getElementById("progress-container");
  courses.forEach(course => {
    const div = document.createElement("div");
    div.innerHTML = `
      <div class="bg-white p-4 rounded shadow">
        <div class="flex justify-between">
          <span>${course.title}</span>
          <span class="text-sm text-gray-500">${course.progress}% completed</span>
        </div>
        <div class="w-full bg-gray-200 rounded h-3 mt-2">
          <div class="bg-blue-600 h-3 rounded w-[${course.progress}%]"></div>
        </div>
      </div>
    `;
    container.appendChild(div);
  });
}
