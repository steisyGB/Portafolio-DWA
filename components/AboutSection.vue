<script setup>
import { GraduationCap, Briefcase, Award, Calendar } from "lucide-vue-next";

const skills = [
  { name: "HTML/CSS", level: 95 },
  { name: "JavaScript", level: 90 },
  { name: "Vue.js", level: 85 },
  { name: "React", level: 80 },
  { name: "Tailwind CSS", level: 92 },
  { name: "Node.js", level: 75 },
  { name: "MySQL", level: 78 },
  { name: "Git/GitHub", level: 88 },
];

const timeline = [
  {
    year: "2023 - Presente",
    title: "Ingeniería en Desarrollo de Software",
    institution: "Universidad",
    description: "Actualmente cursando 3er año de la carrera de Ingeniería en Desarrollo de Software.",
    icon: GraduationCap,
  },
];
</script>

<template>
  <section id="about" class="py-20">
    <div class="container mx-auto px-4">
      <h2 class="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
        Sobre Mí
      </h2>
      <p class="text-center text-purple-500 mb-12 max-w-2xl mx-auto">
        Mi trayectoria 
      </p>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        <div>
          <h3 class="text-2xl font-bold mb-8 text-gray-800">Formación </h3>
          <div class="space-y-8">
            <div v-for="(item, index) in timeline" :key="index" class="flex gap-4">
              <div class="flex-shrink-0">
                <div class="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white">
                  <component :is="item.icon" class="w-6 h-6" />
                </div>
              </div>
              <div class="flex-grow">
                <div class="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                  <div class="flex items-center gap-2 text-purple-400 text-sm mb-2">
                    <Calendar class="w-4 h-4" />
                    <span class="font-semibold">{{ item.year }}</span>
                  </div>
                  <h4 class="text-xl font-bold text-gray-800 mb-1">{{ item.title }}</h4>
                  <p class="text-purple-400 font-medium mb-2">{{ item.institution }}</p>
                  <p class="text-gray-600 text-sm">{{ item.description }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 class="text-2xl font-bold mb-8 text-gray-800">Habilidades Técnicas</h3>
          <div class="space-y-6">
            <div v-for="(skill, index) in skills" :key="index">
              <div class="flex justify-between mb-2">
                <span class="font-semibold text-gray-800">{{ skill.name }}</span>
                <span class="text-purple-400 font-bold">{{ skill.level }}%</span>
              </div>
              <div class="h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  class="h-full bg-gradient-to-r from-purple-400 to-pink-400 rounded-full transition-all duration-1000 ease-out"
                  :style="{ width: skill.level + '%' }"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
