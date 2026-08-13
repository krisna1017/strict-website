<script setup lang="ts">
import PageHero from '~/components/shared/PageHero.vue'
import ContactForm from '~/components/contact/ContactForm.vue'
const { data: hero, error } = await usePageHero('contact')

const contactInfo = [
  {
    label: 'Email Address',
    value: 'strict.creative.agency@gmail.com',
    href: 'mailto:strict.creative.agency@gmail.com',
  },
  { label: 'Phone Number', value: '[-62] 821 4563 8015', href: 'tel:+6282145638015' },
]
</script>

<template>
  <PageHero v-if="hero" :data="hero" />
  <main class="min-h-screen bg-neutral-0 px-4 py-10 md:px-8 md:py-16">
    <section class="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.08fr_1.2fr] md:items-start">
      <div class="bg-secondary-0 p-7 md:p-10">
        <h1
          class="font-anton text-2xl leading-none tracking-[0.04em] text-white uppercase md:text-5xl"
        >
          Send a message.
        </h1>

        <ContactForm class="mt-10" />
      </div>

      <aside class="pt-2">
        <div class="mb-4 flex items-center gap-3">
          <Icon name="streamline:star-2-solid" size="30px" class="bg-semantic-0" />
          <span class="text-sm uppercase tracking-wide text-black font-anton">Get in touch</span>
        </div>

        <h2
          class="font-anton text-3xl uppercase leading-[0.9] tracking-[0.02em] text-black md:text-7xl"
        >
          We're here to help.
        </h2>

        <p class="mt-6 max-w-[700px] text-base leading-8 text-black/70 md:text-lg">
          Placerat neque senectus amet cras efficitur. Aptent malesuada sit conubia tincidunt
          iaculis faucibus arcu et aliquet ad amet cras efficitur sollicitudin maximus elementum hac
          lectus ex fusce.
        </p>

        <h3 class="mt-10 font-anton text-2xl uppercase tracking-[0.04em] text-black md:text-4xl">
          Our contact information
        </h3>

        <div class="mt-8 grid gap-8 md:grid-cols-2">
          <div v-for="item in contactInfo" :key="item.label" class="space-y-2">
            <p class="text-lg uppercase tracking-[0.08em] text-black font-anton">
              {{ item.label }}
            </p>
            <a
              :href="item.href"
              class="inline-block text-md text-blue-700 hover:text-blue-900 font-poppins"
            >
              {{ item.value }}
            </a>
          </div>
        </div>
      </aside>
    </section>
  </main>
</template>
