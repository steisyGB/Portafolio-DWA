<script setup>
import { ref } from "vue";
import { Menu, X } from "lucide-vue-next";

const isMenuOpen = ref(false);
const activeSection = ref("home");

const navItems = [
  { name: "Inicio", id: "home" },
  { name: "Portafolio", id: "portfolio" },
  { name: "Sobre Mí", id: "about" },
  { name: "Contacto", id: "contact" },
];
</script>

<template>
  <nav class="fixed w-full bg-white/90 backdrop-blur-md shadow-lg z-50">
    <div class="container mx-auto px-4 py-4">
      <div class="flex justify-between items-center">
        <div class="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          Steisy Benítez
        </div>

        <div class="hidden md:flex space-x-8">
          <a
            v-for="item in navItems"
            :key="item.id"
            :href="`#${item.id}`"
            @click="activeSection = item.id"
            :class="[
              'hover:text-purple-400 transition-colors font-medium',
              activeSection === item.id ? 'text-purple-400' : 'text-gray-600'
            ]"
          >
            {{ item.name }}
          </a>
        </div>

        <button class="md:hidden text-gray-700" @click="isMenuOpen = !isMenuOpen">
          <X v-if="isMenuOpen" class="w-6 h-6" />
          <Menu v-else class="w-6 h-6" />
        </button>
      </div>

      <div v-if="isMenuOpen" class="md:hidden mt-4 pb-4 space-y-3">
        <a
          v-for="item in navItems"
          :key="item.id"
          :href="`#${item.id}`"
          @click="activeSection = item.id; isMenuOpen = false"
            class="block text-gray-600 hover:text-purple-400 transition-colors font-medium"
        >
          {{ item.name }}
        </a>
      </div>
    </div>
  </nav>
</template>
