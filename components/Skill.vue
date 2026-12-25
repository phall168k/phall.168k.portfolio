<script setup>
const groups = [
  { title: 'Frontend Development', number: '01', items: ['HTML5, CSS3, Sass', 'JavaScript (ES6+), TypeScript', 'Vue.js, Nuxt.js', 'Tailwind CSS, Bootstrap, Element Plus', 'Pinia, Vue Router', 'Responsive Web Design', 'Internationalization (i18n)'] },
  { title: 'Backend Development', number: '02', items: ['Node.js, NestJS, Express.js', 'PHP, Laravel', 'RESTful API Development', 'TypeORM, Prisma, Mongoose', 'JWT, OAuth 2.0', 'Role-Based Access Control (RBAC)', 'Swagger / OpenAPI'] },
  { title: 'Database & Storage', number: '03', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Supabase', 'MinIO (S3-compatible Object Storage)', 'Database Design & Query Optimization'] },
  { title: 'DevOps & Infrastructure', number: '04', items: ['Docker & Docker Compose', 'GitHub Actions (CI/CD)', 'Nginx & Reverse Proxy', 'Cloudflare DNS & Tunnel', 'Linux (Ubuntu, CentOS)', 'SSH & Server Administration', 'Production Deployment'] },
  { title: 'Development Tools', number: '05', items: ['Git & GitHub', 'Visual Studio Code', 'Postman', 'pgAdmin', 'Figma', 'npm, pnpm, Yarn'] },
  { title: 'Software Engineering', number: '06', items: ['Object-Oriented Programming (OOP)', 'SOLID Principles', 'Modular Architecture', 'Authentication & Authorization', 'API Design & Integration', 'Database Modeling', 'Debugging & Troubleshooting'] },
]
const exploring = ['Microservices Architecture', 'WebSocket & Real-time Applications', 'Unit, Integration & E2E Testing', 'Jest, Vitest & Playwright', 'Jenkins', 'Cybersecurity & Security Operations']
</script>

<template>
  <section id="skills" class="relative isolate scroll-mt-20 border-t border-gray-100 py-20 md:py-28">
    <SectionDecoration class="-z-10" />
    <div class="max-w-2xl">
      <p class="text-xs font-semibold uppercase tracking-[0.2em] text-green-500">What I work with</p>
      <h2 class="mt-4 text-4xl font-bold tracking-tight text-gray-800 sm:text-5xl">Technical skills<span class="text-green-500">.</span></h2>
      <p class="mt-6 text-base leading-8 text-gray-500 sm:text-lg">A diverse set of modern technologies, frameworks, and development tools that I use to build scalable, secure, and high-performance applications.</p>
    </div>

    <div class="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      <article v-for="group in groups" :key="group.title" class="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm shadow-gray-200/40 sm:p-7">
        <h3 class="mt-2 text-lg font-bold text-green-600">{{ group.title }}</h3>
        <ul class="mt-5 space-y-3">
          <li v-for="item in group.items" :key="item" class="flex items-start gap-3 text-sm leading-6 text-gray-500">
            <span class="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-green-400" aria-hidden="true"></span>
            <span>{{ item }}</span>
          </li>
        </ul>
      </article>
    </div>

    <div class="mt-5 rounded-2xl border border-green-100 bg-green-50/60 p-6 sm:p-8">
      <div class="flex flex-col gap-6 md:flex-row md:items-start md:gap-12">
        <div class="shrink-0 md:w-52">
          <p class="text-xs font-semibold uppercase tracking-[0.16em] text-green-600">Always learning</p>
          <h3 class="mt-2 text-xl font-bold text-gray-800">Currently exploring</h3>
        </div>
        <ul class="flex flex-wrap gap-2">
          <li v-for="item in exploring" :key="item" class="rounded-full border border-green-100 bg-white px-4 py-2 text-sm text-gray-600">{{ item }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>
