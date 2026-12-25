<script setup>
const projects = [
  {
    number: '01', title: 'MongkulBiz', subtitle: 'Enterprise Resource Planning System', category: 'Professional Project', organization: 'ML Mongkul Realty Co., Ltd.', role: 'Full Stack Development',
    description: 'A comprehensive ERP system that centralizes procurement, purchasing, inventory, construction, and real estate management through automated workflows and centralized data.',
    features: ['Procurement & Purchasing Management', 'Inventory & Warehouse Management', 'Construction & BOQ Management', 'Real Estate Management', 'Multi-branch & Department Management', 'Dynamic Approval Workflows', 'Role-Based Access Control (RBAC)', 'Business Dashboards & Analytics', 'PDF Reporting & Excel Import/Export'],
    technologies: ['Nuxt.js', 'Vue.js', 'TypeScript', 'NestJS', 'PostgreSQL', 'TypeORM', 'Tailwind CSS', 'Element Plus', 'MinIO', 'Docker', 'GitHub Actions'], url: '', linkLabel: 'Visit website',
  },
  {
    number: '02', title: 'Resource Management System', subtitle: 'RMS', category: 'Professional Project', organization: 'MBA Engineering & Construction', role: 'Full Stack Development',
    description: 'A web-based system that centralizes business information and simplifies purchasing, inventory tracking, and construction management.',
    features: ['User Management', 'Purchasing Management', 'Stock & Inventory Management', 'Construction Management', 'Business Data Management'],
    technologies: ['PHP', 'Laravel', 'MySQL', 'JavaScript', 'jQuery', 'Bootstrap', 'HTML', 'CSS'],
  },
  {
    number: '03', title: 'StockPro', subtitle: 'Inventory & Warehouse Management System', category: 'Personal Project', role: 'Full Stack Developer & DevOps',
    description: 'A modern inventory system for products, warehouses, stock movements, and inventory operations, with secure authentication and automated production deployment.',
    features: ['Product, Category & UOM Management', 'Multi-Warehouse Management', 'Stock Receipt & Stock Issue', 'Stock Transfer & Stock Adjustment', 'Stock Movement History', 'Inventory Dashboard & Analytics', 'User, Role & Permission Management', 'JWT Authentication & Session Management', 'Redis Integration', 'Object Storage Integration', 'Automated CI/CD Deployment'],
    technologies: ['Nuxt 4', 'Vue.js', 'TypeScript', 'NestJS', 'PostgreSQL', 'TypeORM', 'Redis', 'MinIO', 'Docker', 'Nginx', 'GitHub Actions', 'Cloudflare Tunnel'], url: 'https://stock-app.phall.site', linkLabel: 'Live demo',
  },
  {
    number: '04', title: 'Mini POS', subtitle: 'Point of Sale System', category: 'Personal Project', role: 'Full Stack Developer',
    description: 'A point-of-sale and inventory system that simplifies sales, purchasing, stock tracking, and daily operations for small and medium-sized businesses.',
    features: ['Sales & Point of Sale Management', 'Product, Category & UOM Management', 'Vendor & Customer Management', 'Purchase Order Management', 'Stock In & Stock Adjustment', 'Dashboard & Business Analytics', 'User & Role Management', 'Bakong KHQR Payment Integration', 'Telegram OTP Verification', 'Activity Logging'],
    technologies: ['Nuxt 4', 'Vue.js', 'TypeScript', 'NestJS'],
    url: 'https://mini-pos.phall.site', linkLabel: 'Live demo',
  },
  {
    number: '05', title: 'Fashion Store', subtitle: 'E-commerce Platform', category: 'Personal Project', role: 'Full Stack Developer',
    description: 'A bilingual fashion storefront and administrative dashboard for managing products, inventory, sales, and customer orders.',
    features: ['Responsive Customer Storefront', 'Product Search & Category Filtering', 'Product Detail Pages', 'Shopping Cart & Checkout', 'Dynamic Bakong KHQR Payments', 'Customer Profiles & Purchase History', 'Administrative Dashboard', 'Product, Category & Banner Management', 'Inventory & Sales Management', 'Multilingual Support'],
    technologies: ['Nuxt.js', 'Vue.js', 'TypeScript', 'Supabase'],
    url: 'https://fashion.phall.site/', linkLabel: 'Live demo',
  },
  {
    number: '06', title: 'News Website', subtitle: 'Online News Portal', category: 'Academic Project', organization: 'Asia Euro University', role: 'Frontend Developer',
    description: 'A responsive university project with a clean interface for browsing, searching, and reading news across different categories.',
    features: ['Responsive Homepage', 'Interactive Banner Slider', 'News Article Listing', 'Article Search', 'Category-Based Filtering', 'Article Detail Pages'],
    technologies: ['Vue 3', 'JavaScript', 'HTML5', 'Tailwind CSS', 'Swiper.js'], url: 'https://js-aeu-news-asm-y3-s2.vercel.app/', linkLabel: 'Live demo',
  },
]
</script>

<template>
  <section id="projects" class="relative isolate scroll-mt-20 border-t border-gray-100 py-20 md:py-28">
    <SectionDecoration class="-z-10" />
    <div class="max-w-3xl">
      <p class="text-xs font-semibold uppercase tracking-[0.2em] text-green-500">Selected work</p>
      <h2 class="mt-4 text-4xl font-bold tracking-tight text-gray-800 sm:text-5xl">Featured projects<span class="text-green-500">.</span></h2>
      <p class="mt-6 text-base leading-8 text-gray-500 sm:text-lg">A collection of professional, personal, and academic projects demonstrating my experience in full-stack development, software architecture, database management, and DevOps. Each one reflects my commitment to building scalable, secure, and user-friendly solutions to real-world problems.</p>
    </div>

    <div class="mt-12 grid gap-5 lg:auto-rows-fr lg:grid-cols-2">
      <article v-for="project in projects" :key="project.number" class="flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
        <div class="flex items-center justify-between gap-4">
          <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-sm font-bold text-green-600">{{ project.number }}</span>
          <span class="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">{{ project.category }}</span>
        </div>
        <h3 class="mt-6 text-2xl font-bold tracking-tight text-gray-800">{{ project.title }}</h3>
        <p class="mt-1 text-sm font-medium text-green-600">{{ project.subtitle }}</p>
        <p class="mt-5 text-sm leading-7 text-gray-500">{{ project.description }}</p>
        <div class="mt-5 space-y-1 text-sm text-gray-500">
          <p v-if="project.organization"><span class="font-semibold text-gray-700">Organization:</span> {{ project.organization }}</p>
          <p><span class="font-semibold text-gray-700">Role:</span> {{ project.role }}</p>
        </div>
        <ul class="mb-6 mt-6 flex flex-wrap gap-2" aria-label="Technologies">
          <li v-for="technology in project.technologies" :key="technology" class="rounded-full border border-gray-100 bg-gray-50 px-3 py-1 text-xs font-medium text-gray-600">{{ technology }}</li>
        </ul>
        <details class="group mt-auto border-t border-gray-100 pt-5">
          <summary class="cursor-pointer list-none text-sm font-semibold text-gray-700 marker:content-none">Key features <span class="ml-1 inline-block text-green-600 transition-transform group-open:rotate-180" aria-hidden="true">⌄</span></summary>
          <ul class="mt-4 space-y-2">
            <li v-for="feature in project.features" :key="feature" class="flex gap-2 text-sm leading-6 text-gray-500"><span class="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-green-400" aria-hidden="true"></span>{{ feature }}</li>
          </ul>
        </details>
        <a v-if="project.url" :href="project.url" target="_blank" rel="noopener noreferrer" class="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-green-600 hover:text-green-700">{{ project.linkLabel }} <span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span></a>
      </article>
    </div>
  </section>
</template>
