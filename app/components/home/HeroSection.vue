<template>
  <section class="relative min-h-screen flex items-center justify-center bg-[#0000C8] py-48">
    <div class="absolute inset-0 bg-noise opacity-40"></div>
    <div
      class="grid grid-cols-12 grid-rows-2 max-w-7xl h-auto place-items-center px-4 md:px-8 mx-auto z-10"
    >
      <div class="col-span-2 row-span-1 hidden lg:block">
        <div class="flex items-center justify-start mb-2">
          <!-- Foto Kiri (Bulan Sabit Kanan Terpotong) -->
          <div class="w-20 h-20 rounded-full overflow-hidden -mr-4 z-0 border-4 border-primary-0">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"
              alt="Team 1"
              class="w-full h-full object-cover object-center grayscale contrast-125"
            />
          </div>

          <!-- Foto Tengah (Lingkaran Utuh) -->
          <div class="w-20 h-20 rounded-full overflow-hidden z-10 border-4 border-primary-0">
            <img
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80"
              alt="Team 2"
              class="w-full h-full object-cover object-center grayscale contrast-125"
            />
          </div>

          <!-- Foto Kanan (Bulan Sabit Kiri Terpotong) -->
          <div class="w-20 h-20 rounded-full overflow-hidden -ml-4 z-20 border-4 border-primary-0">
            <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80"
              alt="Team 3"
              class="w-full h-full object-cover object-center grayscale contrast-125"
            />
          </div>
        </div>

        <!-- Garis Pemisah Kuning -->
        <div class="w-full h-[2px] bg-semantic-0 mb-4"></div>

        <!-- Bagian Bawah: Judul Teks Besar Condensed -->
        <div>
          <h2 class="text-xl uppercase tracking-tight leading-tight text-[#F3E5E5] font-anton">
            THE EXPERT TEAM BRINGS A CREATIVITY TO EVERY PROJECT.
          </h2>
        </div>
      </div>
      <!-- Wrapper utama menggunakan class `group` -->
      <div class="group contents cursor-pointer">
        <!-- Div Pertama -->
        <div
          class="title-hero col-span-12 lg:col-span-8 lg:col-start-3 transition-transform duration-300 ease-out origin-center group-hover:-rotate-3"
        >
          <span
            class="font-anton font-regular text-semantic-0 text-[96px] lg:text-[184px] uppercase leading-none"
          >
            creative
          </span>
        </div>

        <!-- Div Kedua -->
        <div
          class="title-hero col-span-12 lg:col-span-8 lg:col-start-3 lg:row-start-2 transition-transform duration-300 ease-out origin-center group-hover:rotate-3"
        >
          <span
            class="font-anton font-regular text-semantic-0 text-[96px] lg:text-[184px] uppercase leading-none"
          >
            agency
          </span>
        </div>
      </div>
      <div
        class="hidden lg:block col-span-12 lg:col-span-2 lg:row-start-2 lg:col-start-11 justify-start place-content-start place-items-start ml-[-50px] space-y-4"
      >
        <p class="text-white opacity-85 font-poppins text-justify text-base font-regular">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Optio nam enim officiis earum
          numquam consectetur odio hic tempora illo quas!
        </p>
        <button
          class="bg-transparent flex items-center gap-2 text-white hover:text-black font-anton border-2 border-semantic-0 font-regular uppercase text-[16px] tracking-wider py-2 px-6 hover:bg-semantic-0 transition duration-300"
        >
          Get Started
          <div
            class="flex items-center justify-center w-4 h-4 rounded-full bg-neutral-0 text-secondary-0 hover:bg-secondary-0 hover:text-neutral-0 transition duration-300"
          >
            <Icon name="oui:arrow-right" size="12px" />
          </div>
        </button>
      </div>
    </div>

    <!-- Container Utama (Yellow Banner) -->
    <div class="absolute bottom-0 w-full bg-semantic-0 overflow-hidden py-3 md:py-5 select-none">
      <!-- Wrapper Animasi -->
      <div class="flex whitespace-nowrap animate-marquee">
        <!-- Blok Teks Pertama -->
        <div
          class="flex items-center gap-8 px-4 font-anton text-black text-2xl md:text-4xl tracking-wider uppercase shrink-0"
        >
          <span>SOCIAL MEDIA MANAGEMENT</span>
          <span class="text-3xl">✦</span>
          <span>WEB DEVELOPMENT</span>
          <span class="text-3xl">✦</span>
          <span>UI/UX DESIGN</span>
          <span class="text-3xl">✦</span>
          <span>GRAPHIC DESIGN</span>
          <span class="text-3xl">✦</span>
        </div>

        <!-- Blok Teks Kedua (Duplikat untuk Seamless Looping) -->
        <div
          class="flex items-center gap-8 px-4 font-anton text-black text-2xl md:text-4xl tracking-wider uppercase shrink-0"
          aria-hidden="true"
        >
          <span>SOCIAL MEDIA MANAGEMENT</span>
          <span class="text-3xl">✦</span>
          <span>WEB DEVELOPMENT</span>
          <span class="text-3xl">✦</span>
          <span>UI/UX DESIGN</span>
          <span class="text-3xl">✦</span>
          <span>GRAPHIC DESIGN</span>
          <span class="text-3xl">✦</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Animasi Infinite Marquee */
.animate-marquee {
  display: flex;
  width: max-content;
  animation: marquee 20s linear infinite;
}

/* Pause saat di-hover (opsional, hapus jika tidak ingin berhenti) */
.animate-marquee:hover {
  animation-play-state: paused;
}

@keyframes marquee {
  0% {
    transform: translateX(0%);
  }
  100% {
    transform: translateX(-50%);
  }
}
</style>
