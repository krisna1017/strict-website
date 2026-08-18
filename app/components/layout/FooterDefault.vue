<template>
  <footer class="bg-[#1F1F1F] relative">
    <div class="max-w-7xl mx-auto px-8 py-16 font-poppins">
      <!-- top -->
      <div class="grid grid-cols-1 lg:grid-cols-[6fr_1.5fr_2.5fr] gap-16 mb-16">
        <!-- company info -->
        <div>
          <div class="flex flex-col mb-8 gap-3">
            <span class="text-[30px] md:text-[58px] font-black text-white leading-none"
              >Strict.</span
            >
            <p class="text-gray-400 text-[16px] text-justify">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet quisquam repellat
              asperiores laborum perferendis. Soluta porro eveniet numquam expedita sit velit, ab,
              magnam sequi neque, dolore explicabo hic iure a!
            </p>
          </div>
          <div class="flex flex-col gap-3">
            <span class="text-[20px] md:text-[28px] font-anton text-white uppercase"
              >contact us</span
            >
            <span class="text-gray-400 text-[24px]">[+62] 821 4563 8015</span>
            <span class="text-gray-400 text-[24px]">strict.creative@gmail.com</span>
          </div>
        </div>

        <!-- pages -->
        <div>
          <div class="flex flex-col gap-3">
            <span class="font-anton text-[36px] text-yellow-400 uppercase">pages</span>
            <ul class="flex flex-col space-y-5">
              <li>
                <NuxtLink
                  to="/"
                  class="text-gray-400 text-[20px] hover:text-yellow-400"
                  @click="isOpen = false"
                  >Home</NuxtLink
                >
              </li>
              <li>
                <NuxtLink
                  to="/about"
                  class="text-gray-400 text-[20px] hover:text-yellow-400"
                  @click="isOpen = false"
                  >About</NuxtLink
                >
              </li>
              <li>
                <NuxtLink
                  to="/services"
                  class="text-gray-400 text-[20px] hover:text-yellow-400"
                  @click="isOpen = false"
                  >Services</NuxtLink
                >
              </li>
              <li>
                <NuxtLink
                  to="/portfolio"
                  class="text-gray-400 text-[20px] hover:text-yellow-400"
                  @click="isOpen = false"
                  >Portfolio</NuxtLink
                >
              </li>
              <li>
                <NuxtLink
                  to="/blog"
                  class="text-gray-400 text-[20px] hover:text-yellow-400"
                  @click="isOpen = false"
                  >Blog</NuxtLink
                >
              </li>
              <li>
                <NuxtLink
                  to="/contact"
                  class="text-gray-400 text-[20px] hover:text-yellow-400"
                  @click="isOpen = false"
                  >Contact</NuxtLink
                >
              </li>
            </ul>
          </div>
        </div>

        <!-- connect with us -->
        <div>
          <div class="flex flex-col gap-3">
            <span class="font-anton text-[36px] text-yellow-400 uppercase">connect with us</span>
            <ul class="flex flex-col gap-2">
              <div class="space-y-4">
                <a
                  href="#"
                  class="flex items-center gap-4 text-gray-400 text-[20px] hover:text-yellow-400"
                >
                  <div class="p-2 rounded-full bg-yellow-400">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="black"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path
                        d="M16 11.37A4 4 0 1 1 12.63 8
                                                4 4 0 0 1 16 11.37z"
                      />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  </div>
                  Instagram
                </a>

                <a
                  href="#"
                  class="flex items-center gap-4 text-gray-400 text-[20px] hover:text-yellow-400"
                >
                  <div class="p-2 rounded-full bg-yellow-400">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="black"
                    >
                      <path
                        d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.35h-3.14v13.3a2.65 2.65 0 1 1-2.65-2.65c.23 0 .45.03.66.08V9.88a5.8 5.8 0 1 0 5.13 5.76V8.94a7.9 7.9 0 0 0 4.77 1.61V6.69z"
                      />
                    </svg>
                  </div>
                  TikTok
                </a>

                <a
                  href="#"
                  class="flex items-center gap-4 text-gray-400 text-[20px] hover:text-yellow-400"
                >
                  <div class="p-2 rounded-full bg-yellow-400">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="black"
                      width="16"
                      height="16"
                    >
                      <path
                        d="M20.52 3.48A11.86 11.86 0 0 0 12.07 0C5.48 0 .11 5.37.11 11.97c0 2.11.55 4.18 1.6 6.01L0 24l6.2-1.63a11.92 11.92 0 0 0 5.87 1.5h.01c6.59 0 11.96-5.37 11.96-11.97 0-3.19-1.24-6.18-3.52-8.42ZM12.08 21.85h-.01a9.88 9.88 0 0 1-5.04-1.38l-.36-.21-3.68.97.98-3.59-.24-.37a9.84 9.84 0 0 1-1.51-5.3C2.22 6.52 6.62 2.1 12.08 2.1c2.63 0 5.1 1.02 6.95 2.88a9.78 9.78 0 0 1 2.87 6.96c0 5.46-4.4 9.91-9.82 9.91Zm5.44-7.43c-.3-.15-1.79-.88-2.06-.98-.28-.1-.48-.15-.69.15-.2.3-.79.98-.96 1.18-.18.2-.35.23-.65.08-.3-.15-1.27-.47-2.42-1.5-.89-.79-1.5-1.77-1.68-2.07-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.08-.15-.69-1.66-.95-2.27-.25-.59-.5-.51-.69-.52h-.58c-.2 0-.53.08-.81.38-.28.3-1.07 1.05-1.07 2.56 0 1.5 1.1 2.96 1.25 3.16.15.2 2.14 3.27 5.18 4.58.72.31 1.29.5 1.73.64.73.23 1.39.2 1.92.12.59-.09 1.79-.73 2.04-1.43.25-.71.25-1.32.18-1.43-.08-.12-.28-.2-.58-.35Z"
                      />
                    </svg>
                  </div>
                  WhatsApp
                </a>

                <a
                  href="#"
                  class="flex items-center gap-4 text-gray-400 text-[20px] hover:text-yellow-400"
                >
                  <div class="p-2 rounded-full bg-yellow-400">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="black"
                    >
                      <path
                        d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2.17c-3.2.7-3.88-1.54-3.88-1.54-.52-1.34-1.28-1.7-1.28-1.7-1.04-.72.08-.71.08-.71 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.24 3.34.95.1-.74.4-1.24.72-1.52-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.58.23 2.75.11 3.04.73.8 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.35.78 1.03.78 2.08v3.08c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"
                      />
                    </svg>
                  </div>
                  GitHub
                </a>
              </div>
            </ul>
          </div>
        </div>
      </div>

      <hr class="border-white/10 absolute left-0 w-full" />

      <!-- Bottom -->
      <div class="pt-8 flex flex-col md:flex-row items-center justify-between gap-5">
        <p class="text-gray-500 text-sm">© 2026 Strict Creative. All rights reserved.</p>

        <div class="flex items-center gap-6 text-sm">
          <NuxtLink to="/privacy-policy" class="text-gray-500 hover:text-yellow-400 transition">
            Privacy Policy
          </NuxtLink>

          <span class="text-gray-700">•</span>

          <NuxtLink to="/terms" class="text-gray-500 hover:text-yellow-400 transition">
            Terms of Service
          </NuxtLink>
        </div>
      </div>
    </div>
  </footer>
</template>
