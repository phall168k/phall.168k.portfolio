<template>
  <section id="top" class="relative flex min-h-[calc(100vh-4rem)] flex-col justify-center overflow-hidden py-16 sm:py-20">
    <div class="grid items-center gap-14 md:grid-cols-[1.1fr_0.9fr] lg:gap-20">
      <div class="relative z-10 max-w-2xl">
        <div class="inline-flex items-center gap-2.5 rounded-full border border-green-100 bg-green-50 px-4 py-2 text-xs font-medium text-green-700">
          <span class="relative flex h-2 w-2" aria-hidden="true"><span class="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-60 motion-safe:animate-ping"></span><span class="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span></span>
          Available for new projects
        </div>

        <p class="mt-8 text-base font-medium text-gray-500 sm:text-lg">Hi, I'm <span class="font-semibold text-gray-800">EOM Phal</span> <span aria-hidden="true">✳</span></p>
        <h1 class="mt-4 text-[clamp(3rem,6vw,5.5rem)] font-bold leading-[1.05] tracking-[-0.045em] text-gray-800">Building digital <span class="text-green-500">experiences.</span></h1>
        <p class="mt-6 max-w-lg text-base leading-8 text-gray-500 sm:text-lg">I'm a full stack developer turning ideas into thoughtful, reliable web applications — from the interface to the infrastructure behind it.</p>

        <div class="mt-8 flex flex-wrap gap-3">
          <a href="#projects" class="inline-flex items-center gap-3 rounded-full bg-green-500 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-green-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-600">View my work <span aria-hidden="true">↗</span></a>
          <a href="#contact" class="inline-flex items-center gap-3 rounded-full border border-gray-200 bg-white px-6 py-3.5 text-sm font-semibold text-gray-700 transition hover:border-green-300 hover:text-green-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-600">Get in touch <span aria-hidden="true">→</span></a>
        </div>

        <div class="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-gray-100 pt-6 text-sm text-gray-500">
          <span><strong class="font-semibold text-gray-800">3+</strong> years experience</span>
          <span class="hidden h-4 w-px bg-gray-200 sm:block" aria-hidden="true"></span>
          <span>Vue · Nuxt · NestJS</span>
        </div>
      </div>

      <div class="relative mx-auto w-full max-w-md md:max-w-none">
        <div class="pointer-events-none absolute -inset-8 overflow-hidden" aria-hidden="true">
          <div class="absolute inset-x-8 bottom-3 top-10 rounded-full bg-green-100/70 blur-2xl"></div>
          <span class="hero-orb hero-orb-one absolute right-1 top-2 h-28 w-28 rounded-full bg-green-100/80 sm:h-36 sm:w-36"></span>
          <span class="hero-orb hero-orb-two absolute bottom-12 left-0 h-20 w-20 rounded-full border border-green-300/60 sm:h-28 sm:w-28"></span>
          <span class="hero-orb hero-orb-three absolute bottom-2 right-5 h-14 w-14 rounded-full bg-green-200/60 sm:h-20 sm:w-20"></span>
          <span class="hero-orb hero-orb-two absolute left-5 top-12 h-5 w-5 rounded-full bg-green-300/70"></span>
        </div>
        <div class="relative mx-auto max-w-[420px] rounded-[2rem] border border-gray-100 bg-white p-3 shadow-xl shadow-green-900/5 sm:p-4">
          <div class="relative overflow-hidden rounded-[1.35rem] bg-green-50">
            <img src="/profile.png" alt="Portrait of EOM Phal" class="aspect-[4/5] w-full object-cover object-center" />
          </div>
          <div class="flex items-center justify-between gap-4 px-2 pb-2 pt-5">
            <div>
              <p class="text-base font-bold text-gray-800">EOM Phal</p>
              <p class="mt-1 text-sm text-gray-500">Full Stack Developer</p>
            </div>
            <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-600" aria-hidden="true">
              <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path stroke-linecap="round" stroke-linejoin="round" d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-11-2 14" /></svg>
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .hero-orb { animation: hero-float 7s ease-in-out infinite; }
  .hero-orb-two { animation-duration: 8s; animation-delay: -2s; }
  .hero-orb-three { animation-duration: 6s; animation-delay: -4s; }
  @keyframes hero-float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translate(12px, -22px) scale(1.1); }
  }
}
</style>
