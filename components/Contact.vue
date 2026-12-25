<script setup>
// Add your contact details here to display the corresponding links.
const contact = {
  email: 'eomphall@gmail.com',
  github: 'https://github.com/phall168k',
  linkedin: 'https://www.linkedin.com/in/eom-phal-a7b105432',
}

const socialLinks = computed(() => [
  { label: 'GitHub', url: contact.github },
  { label: 'LinkedIn', url: contact.linkedin },
].filter(link => link.url))
</script>

<template>
  <section id="contact" class="relative isolate scroll-mt-20 border-t border-gray-100 py-20 md:py-28">
    <SectionDecoration class="-z-10" />
    <div class="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16 lg:gap-24">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.2em] text-green-500">Get in touch</p>
        <h2 class="mt-4 text-4xl font-bold tracking-tight text-gray-800 sm:text-5xl">Let's connect<span class="text-green-500">.</span></h2>
        <div class="mt-6 h-1 w-12 rounded-full bg-green-500" aria-hidden="true"></div>
      </div>

      <div class="rounded-2xl border border-green-100 bg-green-50/60 p-6 sm:p-8">
        <div class="inline-flex items-center gap-2 rounded-full border border-green-100 bg-white px-3 py-1.5 text-xs font-medium text-green-700">
          <span class="h-2 w-2 rounded-full bg-green-500" aria-hidden="true"></span>
          Available for new projects
        </div>
        <h3 class="mt-6 text-2xl font-bold tracking-tight text-gray-800 sm:text-3xl">Have a project in mind?</h3>
        <p class="mt-4 max-w-xl text-base leading-8 text-gray-500">Whether you have an idea to bring to life or an opportunity to collaborate, I'd love to hear from you.</p>
        <a v-if="contact.email" :href="`mailto:${contact.email}`" class="mt-7 inline-flex items-center gap-3 rounded-full bg-green-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600">Send me an email <span aria-hidden="true">↗</span></a>
        <div v-if="socialLinks.length" class="mt-7 flex flex-wrap gap-3">
          <a v-for="link in socialLinks" :key="link.label" :href="link.url" target="_blank" rel="noopener noreferrer" class="rounded-full border border-green-200 bg-white px-4 py-2 text-sm font-medium text-green-700 transition hover:bg-green-100">{{ link.label }} <span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span></a>
        </div>
      </div>
    </div>
  </section>
</template>
