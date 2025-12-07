<script setup>
import { ref } from "vue";
import { X, ExternalLink } from "lucide-vue-next";

const showModal = ref(false);
const selectedProject = ref(null);

const projects = ref([
  {
    id: 1,
    title: "Sistema de Ventas",
    category: "Web Design",
    image: "https://miro.medium.com/v2/resize:fit:1358/format:webp/1*CPDIH8BWrGipHRJ6o6E2Vw.png",
    tech: ["Vue.js", "Tailwind CSS", "Node.js", "MySQL"],
    link: "#",
  },
  {
    id: 2,
    title: "Gestion de Restaurante GusGus",
    category: "Web Design",
    image: "https://miro.medium.com/v2/resize:fit:1358/format:webp/1*CPDIH8BWrGipHRJ6o6E2Vw.png",
    tech: ["Vue.js", "Tailwind CSS", "Node.js", "MySQL"],
    link: "#",
  },
  {
    id: 3,
    title: "Sistema de Gestion de Contabilidad",
    category: "Web Design",
    image: "https://miro.medium.com/v2/resize:fit:1358/format:webp/1*CPDIH8BWrGipHRJ6o6E2Vw.png",
    tech: ["Vue.js", "Tailwind CSS", "Node.js", "MySQL"],
    link: "#",
  },
  {
    id: 4,
    title: "Sistema de Gestion de Inventario",
    category: "Web Design",
    image: "https://upload.wikimedia.org/wikipedia/commons/4/4f/Csharp_Logo.png",
    tech: ["C#", "MySQL"],
    link: "#",
  },
]);

const openModal = (project) => {
  selectedProject.value = project;
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
  selectedProject.value = null;
};
</script>

<template>
  <section id="portfolio" class="py-20 bg-white/50">
    <div class="container mx-auto px-4">
      <h2 class="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
        Mi Portafolio
      </h2>
      <p class="text-center text-purple-500 mb-12 max-w-2xl mx-auto">
        Proyectos desarrollados con pasión y dedicación
      </p>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <div
          v-for="project in projects"
          :key="project.id"
          class="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 cursor-pointer"
          @click="openModal(project)"
        >
          <div class="relative h-48 overflow-hidden">
            <img
              :src="project.image"
              :alt="project.title"
              class="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
            />
            <div class="absolute top-4 right-4 bg-gradient-to-r from-purple-400 to-pink-400 text-white px-3 py-1 rounded-full text-sm">
              {{ project.category }}
            </div>
          </div>
          <div class="p-6">
            <h3 class="text-xl font-bold mb-2 text-gray-800">{{ project.title }}</h3>
            <p class="text-gray-600 text-sm mb-4 line-clamp-2">{{ project.description }}</p>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="(tech, i) in project.tech.slice(0, 3)"
                :key="i"
                class="bg-purple-100 text-purple-500 px-3 py-1 rounded-full text-xs"
              >
                {{ tech }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal -->
    <div
      v-if="showModal && selectedProject"
      class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      @click="closeModal"
    >
      <div class="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto" @click.stop>
        <div class="relative h-64">
          <img :src="selectedProject.image" :alt="selectedProject.title" class="w-full h-full object-cover" />
          <button
            @click="closeModal"
            class="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
          >
            <X class="w-6 h-6" />
          </button>
        </div>
        <div class="p-8">
          <div class="flex items-center gap-3 mb-4">
            <span class="bg-purple-100 text-purple-500 px-4 py-2 rounded-full font-semibold">
              {{ selectedProject.category }}
            </span>
          </div>
          <h3 class="text-3xl font-bold mb-4 text-gray-800">{{ selectedProject.title }}</h3>
          <p class="text-gray-600 mb-6 leading-relaxed">{{ selectedProject.description }}</p>

          <h4 class="text-xl font-bold mb-3 text-gray-800">Tecnologías Utilizadas</h4>
          <div class="flex flex-wrap gap-2 mb-6">
            <span
              v-for="(tech, i) in selectedProject.tech"
              :key="i"
              class="bg-purple-100 text-purple-500 px-4 py-2 rounded-full font-medium"
            >
              {{ tech }}
            </span>
          </div>

          <a
            :href="selectedProject.link"
            class="inline-flex items-center gap-2 bg-gradient-to-r from-purple-400 to-pink-400 text-white px-6 py-3 rounded-lg font-semibold hover:from-purple-500 hover:to-pink-500 transform hover:-translate-y-1 transition-all shadow-lg"
          >
            Ver Proyecto <ExternalLink class="w-5 h-5" />
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
