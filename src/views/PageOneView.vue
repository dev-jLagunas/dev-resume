<script setup></script>

<template>
  <div class="text-slate-900">
    <main class="a4-page">
      <header>
        <h1 class="font-bold text-3xl">Juan Lagunas</h1>
        <h2 class="text-2xl font-bold">Junior Software Developer</h2>
        <ul
          class="flex justify-center py-1 gap-8 small-font text-white rounded-sm my-2 custom-bg"
        >
          <li>
            <i class="fa-regular fa-envelope mr-1"></i>dev.jlagunas@gmail.com
          </li>
          <li><i class="fa-solid fa-phone mr-1"></i>(619) 903-9146</li>
          <li>
            <i class="fa-brands fa-linkedin mr-1"></i
            >linkedin.com/in/juan-lagunas
          </li>
          <li><i class="fa-solid fa-laptop-code mr-1"></i>Portfolio Site</li>
        </ul>
        <p class="small-font">
          Self-taught frontend developer with over two years of experience
          creating user-focused web projects that follow best practices and
          modern design standards. Experience includes designing and deploying a
          website for a personal business and delivering real-world solutions.
          Brings a well-rounded background in education, customer service, and
          entrepreneurship, with a strong commitment to contributing to a
          professional development team.
        </p>
      </header>
      <section>
        <h3 class="font-semibold text-lg my-2">PROJECTS</h3>
        <article class="small-font mb-2">
          <div class="flex justify-between items-center">
            <h3 class="font-semibold text-xl">Cafe Triangle Website</h3>
            <p class="mr-8 text-sm">Completed: December 2023</p>
          </div>
          <p class="my-1">
            Developed and optimized a responsive, multilingual website for Cafe
            Triangle, a small café in Ishikawa, Japan. This Angular-powered
            project features dark mode, seamless page transitions, Google Maps
            integration, and custom UI components, delivering an engaging and
            accessible experience across devices.
            <span class="underline">Live Site</span>
          </p>
          <ul class="flex gap-7">
            <li class="font-semibold">Made with:</li>
            <li>Angular</li>
            <li>TypeScript</li>
            <li>Tailwind CSS</li>
            <li>Flowbite</li>
            <li>HTML5</li>
            <li>SCSS</li>
          </ul>
          <ul class="flex gap-2 text-center">
            <li class="font-semibold">Features:</li>
            <li>Multilingual Support (English, Japanese, Spanish)</li>
            <li>Dark/Light Modes</li>
            <li>Responsive Design</li>
            <li>Performance Optimization (lazy loading, Angular @defer)</li>
          </ul>
        </article>
        <article class="small-font mb-2">
          <div class="flex justify-between items-center">
            <h3 class="font-semibold text-xl">The Dog Days Website</h3>
            <p class="mr-8 text-sm">Completed: December 2024</p>
          </div>
          <p class="my-1">
            Created a custom website for Harrison’s dog-walking business in
            Menifee, CA, focused on providing essential service information and
            easy one-touch contact. Built with Vue.js and SCSS, the site
            emphasizes responsive design, user experience, and local SEO
            optimization.
            <span class="underline">Live Site</span>
          </p>
          <ul class="flex gap-4">
            <li class="font-semibold">Made with:</li>
            <li>Vue.js</li>
            <li>SCSS</li>
            <li>Formspree</li>
            <li>Vite</li>
          </ul>
          <ul class="flex gap-2 text-center">
            <li class="font-semibold">Features:</li>
            <li>One-Touch Contact</li>
            <li>Custom UI Design</li>
            <li>Responsive Design</li>
            <li>Gallery with Grid Layout</li>
            <li>Local SEO Optimization</li>
            <li>Performance Built with Vite</li>
          </ul>
        </article>
        <article class="small-font mb-2">
          <div class="flex justify-between items-center">
            <h3 class="font-semibold text-xl">Ultimate Todo App</h3>
            <p class="mr-8 text-sm">Completed: June 2024</p>
          </div>
          <p class="my-1">
            Developed a full-featured to-do/shopping list app with Vue 3,
            offering advanced features like Firebase authentication,
            priority-based task sorting, and gamification elements such as a
            point system and celebratory animations. Designed with a fully
            responsive layout and optimized for performance, this app delivers
            an engaging and seamless user experience.
            <span class="underline">Live Site</span>
          </p>
          <ul class="flex gap-2">
            <li class="font-semibold">Made with:</li>
            <li>Vue 3</li>
            <li>Firebase</li>
            <li>Pinia</li>
            <li>Vite</li>
            <li>SCSS</li>
          </ul>

          <ul class="flex gap-2 text-center">
            <li class="font-semibold">Features:</li>
            <li>Dark/Light Mode</li>
            <li>Firebase Login</li>
            <li>Task Sorting</li>
            <li>Gamified Points</li>
            <li>Celebration Animations</li>
            <li>Time Challenges</li>
            <li>Progress Tracking</li>
            <li>Task Counters</li>
            <li>Guided Tour</li>
          </ul>
        </article>
        <article class="small-font mb-2">
          <div class="flex justify-between items-center">
            <h3 class="font-semibold text-xl">Code Chicano Online Blog</h3>
            <p class="mr-8 text-sm">Completed: January 2024</p>
          </div>
          <p class="my-1">
            Code Chicano is a fully functional CRUD application powered by
            Firebase. It features an integrated Quill editor for creating and
            publishing blog posts, with login functionality for user
            authentication. The blog is fully responsive, offering advanced
            features to enhance the user experience.
            <span class="underline">Live Site</span>
          </p>
          <ul class="flex gap-6">
            <li class="font-semibold">Made with:</li>
            <li>Angular</li>
            <li>Angular Material</li>
            <li>Firebase</li>
            <li>Typescript</li>
            <li>SCSS</li>
            <li>Flowbite</li>
          </ul>
          <ul class="flex gap-2 text-center">
            <li class="font-semibold">Features:</li>
            <li>Powered by Firebase (Authentication & Database)</li>
            <li>Quill Editor for Rich Text Editing</li>
            <li>Dark/Light Modes</li>
            <li>Responsive Design</li>
          </ul>
        </article>
      </section>
      <div class="grid grid-cols-4">
        <section class="col-span-3">
          <h3 class="font-semibold text-lg">SKILLS</h3>
          <ul class="grid grid-cols-4 gap-1">
            <li>Javascript</li>
            <li>Typescript</li>
            <li>HTML5</li>
            <li>CSS3</li>
            <li>SCSS</li>
            <li>Tailwind CSS</li>
            <li>Angular</li>
            <li>Vue Js</li>
            <li>UX/UI Design</li>
            <li>Web & App Development</li>
            <li>Communication & Project Management</li>
          </ul>
        </section>
        <section class="col-span-1">
          <h3 class="font-semibold text-lg">EDUCATION</h3>
          <h4>Bachelors of Arts in Linguistics</h4>
          <p>University of California, San Diego</p>
          <p>12/2012 to 06/2015</p>
        </section>
      </div>
    </main>
  </div>
</template>
