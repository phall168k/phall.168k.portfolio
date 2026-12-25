<template>
  <footer class="border-t border-gray-100 bg-white">
    <div class="mx-auto w-[80%] py-10 sm:py-12">
      <div class="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <a href="#top" class="inline-flex items-center gap-2" aria-label="PHALL, back to top">
            <img src="/logo.gif" alt="" class="h-10 w-auto" />
            <span class="font-bold text-green-500">.PHALL</span>
          </a>
          <p class="mt-3 max-w-xs text-sm leading-6 text-gray-500">Building thoughtful, reliable experiences for the web.</p>
        </div>
        <nav aria-label="Footer navigation">
          <p class="text-xs font-semibold uppercase tracking-[0.16em] text-gray-400">Explore</p>
          <ul class="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm text-gray-600">
            <li><a class="transition hover:text-green-600" href="#about">About</a></li>
            <li><a class="transition hover:text-green-600" href="#skills">Skills</a></li>
            <li><a class="transition hover:text-green-600" href="#experience">Experience</a></li>
            <li><a class="transition hover:text-green-600" href="#projects">Projects</a></li>
            <li><a class="transition hover:text-green-600" href="#contact">Contact</a></li>
          </ul>
        </nav>
      </div>
      <div class="mt-10 flex flex-col gap-3 border-t border-gray-100 pt-6 text-xs text-gray-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© {{ new Date().getFullYear() }} EOM Phal. All rights reserved.</p>
        <a href="#top" class="w-fit font-medium text-green-600 transition hover:text-green-700">Back to top <span aria-hidden="true">↑</span></a>
      </div>
    </div>
  </footer>
</template>
