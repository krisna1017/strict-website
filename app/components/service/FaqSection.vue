<script setup lang="ts">
import { ref } from 'vue'
interface FAQ {
  question: string
  answer: string
}

const FAQs: FAQ[] = [
  {
    question: 'What is your process for working with clients?',
    answer:
      "Our process involves understanding the client's needs, conducting research, and developing a tailored strategy to achieve their goals.",
  },
  {
    question: 'How long does it take to complete a project?',
    answer:
      'The timeline for each project varies depending on its complexity and scope. We provide an estimated timeline during the initial consultation.',
  },
  {
    question: 'What industries do you specialize in?',
    answer:
      'We have experience working with clients across various industries, including technology, healthcare, finance, and more.',
  },
  {
    question: 'Do you offer ongoing support after the project is completed?',
    answer:
      "Yes, we offer ongoing support and maintenance services to ensure the continued success of our clients' projects.",
  },
]

const openIndex = ref<number | null>(null)

const toggleFAQ = (index: number) => {
  openIndex.value = openIndex.value === index ? null : index
}
</script>

<template>
  <section
    class="py-16 bg-neutral-0 font-anton h-full text-secondary-0 max-w-7xl mx-auto px-4 lg:px-8"
  >
    <div class="flex flex-col gap-4">
      <div class="flex items-center gap-3">
        <Icon name="streamline:star-2-solid" size="30px" class="bg-semantic-0" />
        <span class="font-anton font-regular text-[16px] uppercase">our faq</span>
      </div>
      <h1 class="font-anton text-4xl md:text-6xl uppercase">answers to your burning questions.</h1>
    </div>
    <div class="grid grid-cols-12 gap-4 mt-12 h-fit">
      <div class="col-span-12 md:col-span-7 space-y-4">
        <div v-for="(faq, index) in FAQs" :key="faq.question">
          <!-- Question -->
          <div class="overflow-hidden flex items-center justify-between">
            <button
              type="button"
              class="faq-button w-full flex items-center justify-between text-left hover:bg-zinc-50 transition-colors"
              @click="toggleFAQ(index)"
            >
              <span class="text-xl tracking-wide md:text-2xl text-black font-anton uppercase">
                {{ faq.question }}
              </span>

              <!-- Icon -->
              <div
                class="shrink-0 size-7 rounded-full bg-black/4 flex items-center justify-center transition-all duration-300 ease-in-out"
              >
                <!-- Close -->
                <Icon
                  v-if="openIndex === index"
                  name="ic:baseline-minus"
                  size="16px"
                  class="text-gray-600"
                />

                <!-- Plus -->
                <Icon v-else name="ic:baseline-plus" size="16px" class="text-gray-600" />
              </div>
            </button>
          </div>
          <!-- divider -->
          <div class="w-full h-[2px] bg-gray-300 mt-4"></div>

          <!-- Answer -->
          <div
            class="overflow-hidden transition-all duration-300 ease-in-out"
            :class="openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'"
          >
            <div class="py-2 mb-2">
              <p class="text-sm font-normal text-zinc-600 leading-relaxed font-poppins">
                {{ faq.answer }}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-span-12 md:col-span-5 bg-secondary-0 p-6 mt-6 md:mt-0">
        <div class="flex flex-col gap-4 items-center justify-center text-center">
          <div class="p-4 rounded-full bg-semantic-0 flex items-center justify-center shrink-0">
            <Icon name="hugeicons:mail-open" class="w-16 h-16 text-black" />
          </div>
          <h2 class="font-anton text-4xl md:text-5xl uppercase text-white leading-tight">
            do you have more questions ?
          </h2>
          <p class="text-gray-300 font-poppins">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod consectetur voluptate
            praesentium, modi quis perferendis ea sequi cupiditate excepturi
          </p>
          <NuxtLink
            to="/contact"
            class="px-6 py-2 bg-transparent border-2 border-semantic-0 text-white font-anton uppercase text-xl tracking-widest hover:bg-semantic-0 hover:text-black transition-colors duration-300 flex items-center gap-2"
          >
            shoot & direct mail
            <div
              class="flex items-center justify-center w-4 h-4 rounded-full bg-neutral-0 text-secondary-0 hover:bg-secondary-0 hover:text-neutral-0 transition duration-300"
            >
              <Icon name="oui:arrow-right" size="12px" />
            </div>
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>
