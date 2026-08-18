<script setup="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const route = useRoute()

const isOpen = ref(false)
const isVisible = ref(true)
const lastScrollY = ref(0)

const toggleMenu = () => {
  isOpen.value = !isOpen.value
}

const handleScroll = () => {
  // Jika menu mobile terbuka, jangan sembunyikan navbar
  if (isOpen.value) return

  const currentScrollY = window.scrollY

  if (currentScrollY < 10) {
    isVisible.value = true
    return
  }

  // Scroll ke bawah -> sembunyikan | Scroll ke atas -> tampilkan
  if (currentScrollY > lastScrollY.value) {
    isVisible.value = false
  } else {
    isVisible.value = true
  }

  lastScrollY.value = currentScrollY
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header
    class="fixed top-0 z-50 w-full transition-transform duration-300 ease-in-out"
    :class="[
      isOpen ? 'bg-black' : 'bg-[#0000C8]',
      isVisible ? 'translate-y-0' : '-translate-y-full',
    ]"
  >
    <nav class="max-w-7xl mx-auto flex items-center justify-between px-4 lg:px-8 h-[88px] lg:h-28">
      <div class="text-[30px] md:text-[58px] font-poppins font-black text-white">Strict.</div>

      <!-- Desktop Navigation -->
      <ul
        class="hidden md:flex justify-between uppercase text-[16px] md:text-[24px] text-slate-200 gap-8 font-anton"
      >
        <li><NuxtLink to="/" active-class="text-semantic-0">Home</NuxtLink></li>
        <li><NuxtLink to="/about" active-class="text-semantic-0">About</NuxtLink></li>
        <li>
          <NuxtLink
            to="/services"
            :class="route.path.startsWith('/services') ? 'text-semantic-0' : ''"
            >Services</NuxtLink
          >
        </li>
        <li>
          <NuxtLink
            to="/portfolio"
            :class="route.path.startsWith('/portfolio') ? 'text-semantic-0' : ''"
            >Portfolio</NuxtLink
          >
        </li>
        <li>
          <NuxtLink to="/blog" :class="route.path.startsWith('/blog') ? 'text-semantic-0' : ''"
            >Blog</NuxtLink
          >
        </li>
        <li>
          <NuxtLink to="/contact" active-class="text-semantic-0">Contact</NuxtLink>
        </li>
      </ul>

      <!-- WhatsApp Button -->
      <a
        href="https://wa.me/1234567890"
        target="_blank"
        rel="noopener noreferrer"
        class="hidden lg:block uppercase text-white border border-semantic-0 px-6 py-2 font-anton tracking-wider text-[24px]"
      >
        whatsapp
      </a>

      <!-- Mobile Menu Button -->
      <button
        class="md:hidden p-2 rounded-lg text-white hover:bg-white/10 transition z-50"
        @click="toggleMenu"
      >
        <svg
          v-if="!isOpen"
          xmlns="http://www.w3.org/2000/svg"
          class="w-7 h-7"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
        </svg>

        <svg
          v-else
          xmlns="http://www.w3.org/2000/svg"
          class="w-8 h-8"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="M6 6L18 18M18 6L6 18" />
        </svg>
      </button>

      <!-- Mobile Menu Overlay -->
      <div
        v-if="isOpen"
        class="fixed inset-0 top-[88px] bg-black text-white font-anton px-6 py-8 z-40 h-[calc(100vh-88px)] overflow-y-auto"
      >
        <ul class="flex flex-col gap-6 uppercase text-[20px] tracking-wider font-anton">
          <li>
            <NuxtLink to="/" active-class="text-semantic-0" @click="isOpen = false">Home</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/about" active-class="text-semantic-0" @click="isOpen = false"
              >About</NuxtLink
            >
          </li>
          <li>
            <NuxtLink
              to="/services"
              :class="route.path.startsWith('/services') ? 'text-semantic-0' : ''"
              @click="isOpen = false"
              >Services</NuxtLink
            >
          </li>
          <li>
            <NuxtLink
              to="/portfolio"
              :class="route.path.startsWith('/portfolio') ? 'text-semantic-0' : ''"
              @click="isOpen = false"
              >Portfolio</NuxtLink
            >
          </li>
          <li>
            <NuxtLink
              to="/blog"
              :class="route.path.startsWith('/blog') ? 'text-semantic-0' : ''"
              @click="isOpen = false"
              >Blog</NuxtLink
            >
          </li>
          <li>
            <NuxtLink to="/contact" active-class="text-semantic-0" @click="isOpen = false"
              >Contact</NuxtLink
            >
          </li>
        </ul>
      </div>
    </nav>
  </header>
</template>
