<script setup>
const menuOpen = ref(false)
const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
]
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur-sm" @keydown.esc="menuOpen = false">
    <nav class="mx-auto flex h-16 w-[80%] items-center justify-between" aria-label="Main navigation">
      <a href="#top" class="flex shrink-0 items-center gap-2" aria-label="PHALL, back to top" @click="menuOpen = false">
        <img class="h-12 w-auto" src="/logo.gif" alt="" />
        <span class="font-bold text-green-500">.PHALL</span>
      </a>

      <div class="hidden items-center gap-7 md:flex">
        <a v-for="link in links" :key="link.href" :href="link.href" class="text-sm font-medium text-gray-600 transition hover:text-green-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-500">{{ link.label }}</a>
        <a href="#contact" class="rounded-full bg-green-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-500">Let's talk <span aria-hidden="true">↗</span></a>
      </div>

      <button type="button" class="flex h-10 w-10 items-center justify-center rounded-lg text-gray-700 hover:bg-green-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-500 md:hidden" :aria-expanded="menuOpen" aria-controls="mobile-navigation" :aria-label="menuOpen ? 'Close menu' : 'Open menu'" @click="menuOpen = !menuOpen">
        <svg v-if="!menuOpen" class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16" /></svg>
        <svg v-else class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" d="M6 6l12 12M18 6 6 18" /></svg>
      </button>
    </nav>

    <nav v-if="menuOpen" id="mobile-navigation" aria-label="Mobile navigation" class="border-t border-gray-100 bg-white md:hidden">
      <div class="mx-auto flex w-[80%] flex-col py-3">
        <a v-for="link in links" :key="link.href" :href="link.href" class="rounded-lg px-3 py-3 text-sm font-medium text-gray-600 hover:bg-green-50 hover:text-green-700" @click="menuOpen = false">{{ link.label }}</a>
        <a href="#contact" class="mt-2 rounded-lg bg-green-50 px-3 py-3 text-sm font-semibold text-green-700" @click="menuOpen = false">Let's talk <span aria-hidden="true">↗</span></a>
      </div>
    </nav>
  </header>
</template>
