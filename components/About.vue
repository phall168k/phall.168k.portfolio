<template>
  <section id="about" class="relative isolate scroll-mt-20 border-t border-gray-100 py-20 md:py-28">
    <SectionDecoration class="-z-10" />
    <div class="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16 lg:gap-24">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.2em] text-green-500">Get to know me</p>
        <h2 class="mt-4 text-4xl font-bold tracking-tight text-gray-800 sm:text-5xl">About me<span class="text-green-500">.</span></h2>
        <div class="mt-6 h-1 w-12 rounded-full bg-green-500" aria-hidden="true"></div>
      </div>

      <div>
        <p class="text-xl font-semibold leading-relaxed text-gray-800 sm:text-2xl">
          I'm EOM Phal, a Full Stack Developer with over <span class="text-green-500">3 years of professional experience</span> building scalable, secure, and user-friendly web applications.
        </p>
        <p class="mt-6 text-base leading-8 text-gray-500 sm:text-lg">
          I specialize in Nuxt.js, Vue.js, NestJS, TypeScript, and PostgreSQL, with hands-on experience in software architecture, database management, and DevOps. I'm passionate about transforming complex business requirements into reliable and impactful digital solutions.
        </p>
        <div class="mt-8 flex flex-wrap gap-2" aria-label="Core technologies">
          <span v-for="technology in ['Nuxt.js', 'Vue.js', 'NestJS', 'TypeScript', 'PostgreSQL']" :key="technology" class="rounded-full border border-green-100 bg-green-50 px-4 py-2 text-sm font-medium text-green-700">{{ technology }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
