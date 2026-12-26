<script setup>
useHead({ 
    title: 'EOM Phal | Full Stack Developer', 
    meta: [
        { 
            name: 'description', 
            content: 'Explore EOM Phal’s portfolio of full-stack web applications, software architecture, and DevOps projects.' 
        }
    ] 
});
</script>
<template>
  <div class="relative isolate">
    <SectionDecoration class="-z-10" />
    <div class="w-[80%] mx-auto">
    <Hero />
    <About />
    <Skill />
    <Experience />
    <Project />
    <Contact />
    </div>
  </div>
</template>
