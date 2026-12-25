<script setup>
const roles = [
  {
    period: 'Feb 2025 — Present', current: true,
    company: 'ML Mongkul Realty Co., Ltd.', role: 'IT Support | Full Stack Development',
    location: 'Phnom Penh, Cambodia',
    description: 'Developing enterprise ERP solutions, business automation, RESTful APIs, and production infrastructure.',
    technologies: ['NestJS', 'Nuxt.js', 'Laravel', 'MySQL','PostgreSQL', 'TypeScript', 'Docker', 'CI/CD'],
  },
]
</script>

<template>
  <section id="experience" class="relative isolate scroll-mt-20 border-t border-gray-100 py-20 md:py-28">
    <SectionDecoration class="-z-10" />
    <div class="max-w-2xl">
      <p class="text-xs font-semibold uppercase tracking-[0.2em] text-green-500">My journey</p>
      <h2 class="mt-4 text-4xl font-bold tracking-tight text-gray-800 sm:text-5xl">Experience<span class="text-green-500">.</span></h2>
      <p class="mt-6 text-base leading-8 text-gray-500 sm:text-lg">Building practical solutions and growing through real-world challenges.</p>
    </div>

    <div class="mt-12 rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
      <div class="grid grid-cols-1 gap-6 border-b border-gray-100 pb-8 sm:grid-cols-3">
        <div><p class="text-sm text-gray-500">Professional experience</p><p class="mt-2 text-2xl font-bold text-green-600">3+</p><p class="mt-1 text-sm text-gray-600">Years</p></div>
        <div><p class="text-sm text-gray-500">Organizations</p><p class="mt-2 text-2xl font-bold text-gray-800">01</p><p class="mt-1 text-sm text-gray-600">Companies</p></div>
        <div><p class="text-sm text-gray-500">Specialization</p><p class="mt-2 text-2xl font-bold text-gray-800">Full Stack</p><p class="mt-1 text-sm text-gray-600">Development</p></div>
      </div>

      <ol class="mt-8">
        <li v-for="(item, index) in roles" :key="item.company" class="relative pl-10" :class="index < roles.length - 1 ? 'pb-10' : ''">
          <span v-if="index < roles.length - 1" class="absolute bottom-0 left-[11px] top-7 w-px bg-gray-200" aria-hidden="true"></span>
          <span class="absolute left-0 top-0 flex h-6 w-6 items-center justify-center rounded-full bg-green-50 text-green-600" aria-hidden="true">
            <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7"><path stroke-linecap="round" stroke-linejoin="round" d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M4 11h16M10 11v2h4v-2M5 7h14a1 1 0 0 1 1 1v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a1 1 0 0 1 1-1Z" /></svg>
          </span>
          <div class="flex flex-wrap items-center gap-2"><p class="text-xs font-medium uppercase tracking-wide text-gray-500">{{ item.period }}</p><span v-if="item.current" class="rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">Current</span></div>
          <h3 class="mt-5 text-xl font-bold text-gray-800">{{ item.company }}</h3>
          <p class="mt-1 font-semibold text-gray-700">{{ item.role }}</p>
          <p class="mt-4 flex items-center gap-1.5 text-sm text-gray-500"><svg class="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21s7-4.5 7-11a7 7 0 1 0-14 0c0 6.5 7 11 7 11Z" /><circle cx="12" cy="10" r="2.5" /></svg>{{ item.location }}</p>
          <p class="mt-4 max-w-3xl leading-7 text-gray-600">{{ item.description }}</p>
          <ul class="mt-5 flex flex-wrap gap-2"><li v-for="technology in item.technologies" :key="technology" class="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">{{ technology }}</li></ul>
        </li>
      </ol>
    </div>
  </section>
</template>
