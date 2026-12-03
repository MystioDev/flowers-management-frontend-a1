<script setup>
import { GetFlowers, PostFLowers } from "./flowers";
</script>

<script>
export default {
  name: "FlowersManager",
  data() {
    return {
      flowers: [],

      newFLower: {
        name: "",
        color: "",
        image: "",
        isAngiosperm: false,
      },
    };
  },
  mounted() {
    this.loadFlowers();
  },
  methods: {
    async loadFlowers() {
      this.flowers = await GetFlowers();
    },
  },
};
</script>

<template>
  <table>
    <thead>
      <tr>
        <th>id</th>
        <th>name</th>
        <th>color</th>
        <th>image</th>
        <th>isangiosperm</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="flower in flowers" :key="flower.id">
        <td>{{ flower.id }}</td>
        <td>{{ flower.name }}</td>
        <td>{{ flower.color }}</td>
        <td><img :src="flower.image" :alt="flower.name" /></td>
        <td>{{ flower.isAngiosperm }}</td>
      </tr>
    </tbody>
  </table>
</template>
