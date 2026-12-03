<script setup>
import FlowersManagement from "./components/FlowersManagement.vue";
import HelloWorld from "./components/HelloWorld.vue";

const features = [
  {
    title: "Vue 3 Composition API",
    description:
      "Built with single-file components (<script setup>) and reactive primitives out of the box.",
    badge: "Vue 3.5+",
  },
  {
    title: "Tailwind CSS v4",
    description:
      "Zero-configuration CSS-first styling powered by the official @tailwindcss/vite plugin.",
    badge: "Tailwind v4",
  },
  {
    title: "Instant Vite Tooling",
    description:
      "Lightning-fast dev server startup, instant Hot Module Replacement, and optimized production builds.",
    badge: "Vite 6",
  },
];
</script>

<template>
  <FlowersManagement />
</template>
