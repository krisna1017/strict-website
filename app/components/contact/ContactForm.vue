<script setup lang="ts">
import { reactive, ref } from 'vue'

interface FormData {
  name: string
  email: string
  phone: string
  address: string
  message: string
}

interface FormErrors {
  name: string
  email: string
  phone: string
  address: string
  message: string
}

const form = reactive<FormData>({
  name: '',
  email: '',
  phone: '',
  address: '',
  message: '',
})

const errors = reactive<FormErrors>({
  name: '',
  email: '',
  phone: '',
  address: '',
  message: '',
})

const isLoading = ref(false)
const successMessage = ref('')
const serverError = ref('')

const validateForm = () => {
  let isValid = true

  errors.name = ''
  errors.email = ''
  errors.phone = ''
  errors.address = ''
  errors.message = ''

  // Name
  if (!form.name.trim()) {
    errors.name = 'Nama wajib diisi.'
    isValid = false
  } else if (form.name.trim().length < 3) {
    errors.name = 'Nama minimal 3 karakter.'
    isValid = false
  }

  // Email
  if (!form.email.trim()) {
    errors.email = 'Email wajib diisi.'
    isValid = false
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Format email tidak valid.'
    isValid = false
  }

  // Phone
  if (!form.phone.trim()) {
    errors.phone = 'Nomor telepon wajib diisi.'
    isValid = false
  } else if (!/^[0-9+\-\s()]+$/.test(form.phone)) {
    errors.phone = 'Nomor telepon tidak valid.'
    isValid = false
  }

  // Address
  if (!form.address.trim()) {
    errors.address = 'Alamat wajib diisi.'
    isValid = false
  }

  // Message
  if (!form.message.trim()) {
    errors.message = 'Pesan wajib diisi.'
    isValid = false
  } else if (form.message.trim().length < 10) {
    errors.message = 'Pesan minimal 10 karakter.'
    isValid = false
  }

  return isValid
}

const clearError = (field: keyof FormErrors) => {
  errors[field] = ''
  serverError.value = ''
  successMessage.value = ''
}

const handleSubmit = async () => {
  successMessage.value = ''
  serverError.value = ''

  if (!validateForm()) {
    return
  }

  isLoading.value = true

  try {
    await $fetch('/api/contact', {
      method: 'POST',
      body: {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        message: form.message.trim(),
      },
    })

    successMessage.value = 'Pesan berhasil dikirim. Terima kasih sudah menghubungi saya.'

    // Reset form
    form.name = ''
    form.email = ''
    form.phone = ''
    form.address = ''
    form.message = ''
  } catch (error: any) {
    serverError.value = error?.data?.statusMessage || 'Terjadi kesalahan. Silakan coba lagi.'
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <form class="space-y-6" @submit.prevent="handleSubmit">
    <!-- Name -->
    <div>
      <input
        id="name"
        v-model="form.name"
        type="text"
        autocomplete="name"
        placeholder="Enter a Full Name"
        class="w-full border-b-2 border-semantic-0 py-3 text-base outline-none transition bg-transparent text-white"
        :class="errors.name ? 'border-red-500' : ''"
        @input="clearError('name')"
      />

      <p v-if="errors.name" class="mt-1.5 text-sm text-red-500">
        {{ errors.name }}
      </p>
    </div>

    <!-- Email -->
    <div>
      <input
        id="email"
        v-model="form.email"
        type="email"
        autocomplete="email"
        placeholder="example@email.com"
        class="w-full border-b-2 border-semantic-0 py-3 text-base outline-none transition bg-transparent text-white"
        :class="errors.email ? 'border-red-500' : ''"
        @input="clearError('email')"
      />

      <p v-if="errors.email" class="mt-1.5 text-sm text-red-500">
        {{ errors.email }}
      </p>
    </div>

    <!-- Phone -->
    <div>
      <input
        id="phone"
        v-model="form.phone"
        type="tel"
        autocomplete="tel"
        placeholder="+62 812 3456 7890"
        class="w-full border-b-2 border-semantic-0 py-3 text-base outline-none transition bg-transparent text-white"
        :class="errors.phone ? 'border-red-500' : ''"
        @input="clearError('phone')"
      />

      <p v-if="errors.phone" class="mt-1.5 text-sm text-red-500">
        {{ errors.phone }}
      </p>
    </div>

    <!-- Address -->
    <div>
      <textarea
        id="address"
        v-model="form.address"
        rows="3"
        autocomplete="street-address"
        placeholder="Enter your address"
        class="w-full resize-none border-b-2 border-semantic-0 py-3 text-base outline-none transition bg-transparent text-white"
        :class="errors.address ? 'border-red-500' : ''"
        @input="clearError('address')"
      />

      <p v-if="errors.address" class="mt-1.5 text-sm text-red-500">
        {{ errors.address }}
      </p>
    </div>

    <!-- Message -->
    <div>
      <textarea
        id="message"
        v-model="form.message"
        rows="5"
        placeholder="Write your message..."
        class="w-full resize-none border-b-2 border-semantic-0 py-3 text-base outline-none transition bg-transparent text-white"
        :class="errors.message ? 'border-red-500' : ''"
        @input="clearError('message')"
      />

      <p v-if="errors.message" class="mt-1.5 text-sm text-red-500">
        {{ errors.message }}
      </p>
    </div>

    <!-- Server Error -->
    <div
      v-if="serverError"
      class="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
    >
      {{ serverError }}
    </div>

    <!-- Success -->
    <div
      v-if="successMessage"
      class="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-600"
    >
      {{ successMessage }}
    </div>

    <!-- Submit -->
    <button
      type="submit"
      :disabled="isLoading"
      class="font-anton w-fit bg-transparent border-2 border-semantic-0 px-6 py-3.5 text-lg tracking-widest text-white transition hover:bg-semantic-0 hover:text-secondary-0 disabled:cursor-not-allowed disabled:opacity-60"
    >
      <span v-if="isLoading"> Sending... </span>

      <span v-else class="uppercase"> submit your inquiry. </span>
    </button>
  </form>
</template>
