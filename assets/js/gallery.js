const galleryItems = [
  {
    title: "Luxury Wedding Setup",
    category: "Wedding",
    desc: "Elegant balloon arch & floral styling",
    price: "₹8,999",
    features: "Arch • Backdrop • Styling",
    image: "/assets/images/wedding.jpg",
    slug: "luxury-wedding"
  },
  {
    title: "Birthday Celebration",
    category: "Birthday",
    desc: "Custom pastel balloon decor",
    price: "₹4,999",
    features: "Garland • Name Board • Setup",
    image: "/assets/images/gallery-2.jpg",
    slug: "birthday-celebration"
  },
  {
    title: "Baby Shower Theme",
    category: "Baby Shower",
    desc: "Soft elegant styling",
    price: "₹6,499",
    features: "Backdrop • Balloons • Props",
    image: "/assets/images/baby-shower.jpg",
    slug: "baby-shower"
  }
];

const galleryGrid = document.getElementById("galleryGrid");

galleryGrid.innerHTML = galleryItems
  .map(
    (item) => `
      <a
        href="gallery-details.html?project=${item.slug}"
        class="group block bg-white dark:bg-luxury-800 rounded-3xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-2 transition duration-300"
      >
        <div class="relative overflow-hidden">

          <img
            src="${item.image}"
            alt="${item.title}"
            class="w-full h-72 object-cover group-hover:scale-105 transition duration-700"
          >

          <!-- Category Badge -->
          <span class="absolute top-4 left-4 bg-white/90 dark:bg-luxury-900/90 text-premium-500 text-xs font-semibold px-4 py-2 rounded-full">
            ${item.category}
          </span>

        </div>

        <div class="p-6">

          <!-- Price -->
          <p class="text-premium-500 font-semibold mb-2">
            Starting from ${item.price}
          </p>

          <!-- Title -->
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white">
            ${item.title}
          </h3>

          <!-- Description -->
          <p class="text-gray-600 dark:text-gray-300 mt-2">
            ${item.desc}
          </p>

          <!-- Features -->
          <p class="text-sm text-gray-500 dark:text-gray-400 mt-4">
            ${item.features}
          </p>

          <!-- CTA -->
          <div class="mt-5 text-premium-500 font-medium">
            View Details →
          </div>

        </div>
      </a>
    `
  )
  .join("");