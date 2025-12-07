<script setup>
import { ref } from "vue";
import { Mail, Phone, MapPin, Github, Linkedin, CheckCircle2 } from "lucide-vue-next";

const formData = ref({ name: "", email: "", message: "" });
const formErrors = ref({});
const formSubmitted = ref(false);

const validateForm = () => {
  const errors = {};
  if (!formData.value.name.trim()) errors.name = "El nombre es requerido";
  if (!formData.value.email.trim()) {
    errors.email = "El email es requerido";
  } else if (!/\S+@\S+\.\S+/.test(formData.value.email)) {
    errors.email = "Email inválido";
  }
  if (!formData.value.message.trim()) errors.message = "El mensaje es requerido";
  return errors;
};

const handleSubmit = (e) => {
  e.preventDefault();
  const errors = validateForm();
  formErrors.value = errors;
  if (Object.keys(errors).length === 0) {
    formSubmitted.value = true;
    setTimeout(() => {
      formSubmitted.value = false;
      formData.value = { name: "", email: "", message: "" };
    }, 3000);
  }
};
</script>

<template>
  <section id="contact" class="py-20 bg-white/50">
    <div class="container mx-auto px-4">
      <h2 class="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
        Contacto
      </h2>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
        <div class="space-y-6">
          <div class="bg-white p-6 rounded-2xl shadow-lg">
            <div class="flex items-center gap-4 mb-4">
              <div class="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-400">
                <Mail class="w-6 h-6" />
              </div>
              <div>
                <h3 class="font-bold text-gray-800">Email</h3>
                <p class="text-gray-600">gisselbenitez365@gmail.com</p>
              </div>
            </div>
          </div>

          <div class="bg-white p-6 rounded-2xl shadow-lg">
            <div class="flex items-center gap-4 mb-4">
              <div class="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-400">
                <Phone class="w-6 h-6" />
              </div>
              <div>
                <h3 class="font-bold text-gray-800">Teléfono</h3>
                <p class="text-gray-600">+503 7725-6463</p>
              </div>
            </div>
          </div>

          <div class="bg-white p-6 rounded-2xl shadow-lg">
            <div class="flex items-center gap-4 mb-4">
              <div class="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-400">
                <MapPin class="w-6 h-6" />
              </div>
              <div>
                <h3 class="font-bold text-gray-800">Ubicación</h3>
                <p class="text-gray-600">San Miguel, El Salvador</p>
              </div>
            </div>
          </div>

          <div class="flex gap-4">
            <a
              href="#"
              class="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white hover:from-purple-500 hover:to-pink-500 transform hover:-translate-y-1 transition-all shadow-md"
            >
              <Github class="w-6 h-6" />
            </a>

          </div>
        </div>

        <div class="bg-white p-8 rounded-2xl shadow-lg">
          <div v-if="formSubmitted" class="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg flex items-center gap-2">
            <CheckCircle2 class="w-5 h-5" />
            <span>¡Mensaje enviado con éxito!</span>
          </div>

          <form @submit="handleSubmit">
            <div class="mb-6">
              <label class="block text-gray-700 font-semibold mb-2">Nombre</label>
              <input
                type="text"
                v-model="formData.name"
                :class="[
                  'w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:border-purple-400 transition-colors',
                  formErrors.name ? 'border-red-500' : 'border-gray-300'
                ]"
                placeholder="Tu nombre"
              />
              <p v-if="formErrors.name" class="text-red-500 text-sm mt-1">{{ formErrors.name }}</p>
            </div>

            <div class="mb-6">
              <label class="block text-gray-700 font-semibold mb-2">Email</label>
              <input
                type="email"
                v-model="formData.email"
                :class="[
                  'w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:border-purple-400 transition-colors',
                  formErrors.email ? 'border-red-500' : 'border-gray-300'
                ]"
                placeholder="tu@email.com"
              />
              <p v-if="formErrors.email" class="text-red-500 text-sm mt-1">{{ formErrors.email }}</p>
            </div>

            <div class="mb-6">
              <label class="block text-gray-700 font-semibold mb-2">Mensaje</label>
              <textarea
                v-model="formData.message"
                rows="5"
                :class="[
                  'w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:border-purple-400 transition-colors resize-none',
                  formErrors.message ? 'border-red-500' : 'border-gray-300'
                ]"
                placeholder="Tu mensaje..."
              />
              <p v-if="formErrors.message" class="text-red-500 text-sm mt-1">{{ formErrors.message }}</p>
            </div>

            <button
              type="submit"
              class="w-full bg-gradient-to-r from-purple-400 to-pink-400 text-white py-3 rounded-lg font-semibold hover:from-purple-500 hover:to-pink-500 transform hover:-translate-y-1 transition-all shadow-lg"
            >
              Enviar Mensaje
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>
