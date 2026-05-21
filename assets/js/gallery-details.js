const projects = {
  "luxury-wedding": {
    title: "Luxury Wedding Setup",
    price: "₹8,999",
    category: "Wedding",
    desc: "Elegant balloon arch & floral styling for unforgettable wedding moments.",
    features: [
      "Premium Balloon Arch",
      "Luxury Backdrop",
      "Floral Styling",
      "Full Installation"
    ],
    image: "/assets/images/gallery-1.jpg"
  },

  "birthday-celebration": {
    title: "Birthday Celebration",
    price: "₹4,999",
    category: "Birthday",
    desc: "Custom pastel birthday decoration with beautiful styling.",
    features: [
      "Balloon Garland",
      "Name Board",
      "Cake Area Styling"
    ],
    image: "/assets/images/gallery-2.jpg"
  },

  "baby-shower": {
    title: "Baby Shower Theme",
    price: "₹6,499",
    category: "Baby Shower",
    desc: "Soft elegant decor for beautiful baby shower celebrations.",
    features: [
      "Backdrop Setup",
      "Theme Props",
      "Balloon Styling"
    ],
    image: "/assets/images/gallery-3.jpg"
  }
};

const params = new URLSearchParams(window.location.search);
const slug = params.get("project");

const project = projects[slug];

const container = document.getElementById("galleryDetails");

if (project) {
  container.innerHTML = `
    <div class="grid md:grid-cols-2 gap-12 items-center">

      <img
        src="${project.image}"
        class="rounded-3xl shadow-xl w-full"
      >

      <div>

        <p class="text-premium-500 font-semibold uppercase tracking-[0.2em]">
          ${project.category}
        </p>

        <h1 class="text-4xl font-bold mt-3 text-gray-900 dark:text-white">
          ${project.title}
        </h1>

        <p class="text-premium-500 text-2xl font-semibold mt-4">
          Starting from ${project.price}
        </p>

        <p class="mt-6 text-gray-600 dark:text-gray-300">
          ${project.desc}
        </p>

        <ul class="mt-8 space-y-3 text-gray-700 dark:text-gray-200">
          ${project.features
            .map(item => `<li>✓ ${item}</li>`)
            .join("")}
        </ul>

        <button class="mt-8 bg-premium-500 hover:bg-premium-600 text-white px-8 py-3 rounded-full transition">
          Book Similar Setup
        </button>

      </div>

    </div>
  `;
}