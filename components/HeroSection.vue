<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { Code, Palette, Database, Layout } from "lucide-vue-next";

const currentSlide = ref(0);
const slides = [
  { url: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200", title: "Desarrollo Web " },
  { url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200", title: "VUE.JS" },
  { url: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200", title: "Código C#" },
];

const services = [];

let slideInterval;
onMounted(() => {
  slideInterval = setInterval(() => {
    currentSlide.value = (currentSlide.value + 1) % slides.length;
  }, 5000);
});

onUnmounted(() => {
  if (slideInterval) clearInterval(slideInterval);
});
</script>

<template>
  <section id="home" class="pt-24 pb-12 md:pt-32 md:pb-20">
    <div class="relative h-96 md:h-[500px] overflow-hidden mb-12">
      <div
        v-for="(slide, index) in slides"
        :key="index"
        :class="[
          'absolute inset-0 transition-opacity duration-1000',
          index === currentSlide ? 'opacity-100' : 'opacity-0'
        ]"
      >
        <img :src="slide.url" :alt="slide.title" class="w-full h-full object-cover" />
        <div class="absolute inset-0 bg-gradient-to-r from-purple-900/50 to-pink-900/50 flex items-center justify-center">
          <div class="text-center text-white px-4">
            <h2 class="text-4xl md:text-6xl font-bold mb-4">{{ slide.title }}</h2>
            <div class="flex justify-center space-x-2 mt-8">
              <button
                v-for="(_, i) in slides"
                :key="i"
                @click="currentSlide = i"
                :class="[
                  'w-3 h-3 rounded-full transition-all',
                  i === currentSlide ? 'bg-white w-8' : 'bg-white/50'
                ]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="container mx-auto px-4">
      <div class="max-w-4xl mx-auto text-center mb-16">
        <h1 class="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
          Hola, soy Steisy Gissel Benítez Machado
        </h1>
        <p class="text-xl md:text-2xl text-purple-500 mb-4">
          Estudiante de Ingeniería en Desarrollo de Software & Desarrolladora
        </p>
        <p class="text-lg text-slate-500 mb-8 leading-relaxed">
          Soy estudiante de tercer año de Ingeniería en Desarrollo de Software, tengo 20 años y me apasiona el diseño y desarrollo de páginas web. Me gusta crear interfaces modernas, funcionales y visualmente atractivas, combinando creatividad con buenas prácticas de programación.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#portfolio"
            class="bg-gradient-to-r from-purple-400 to-pink-400 text-white px-8 py-3 rounded-full font-semibold hover:from-purple-500 hover:to-pink-500 transform hover:-translate-y-1 transition-all shadow-lg"
          >
            Ver Proyectos
          </a>
          <a
            href="#contact"
            class="border-2 border-purple-400 text-purple-400 px-8 py-3 rounded-full font-semibold hover:bg-purple-400 hover:text-white transition-all"
          >
            Contactar
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
