<script setup>
import { DeleteFLowers, GetFlowers, PostFLowers } from "./flowers";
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
    async CreateFlowers() {
      if (!this.newFLower.name) {
        alert("nev megadasa kotelezo");
        return;
      }

      if (!this.newFLower.color) {
        alert("color megadasa kotelezo");
        return;
      }

      if (!this.newFLower.image) {
        alert("image megadasa kotelezo");
        return;
      }

      if (this.newFLower.isAngiosperm === undefined) {
        alert("isangiosperm megadasa kotelezo");
        return;
      }
      await PostFLowers(this.newFLower);
      await this.loadFlowers();
    },
    async Delete(id) {
      await DeleteFLowers(id);
      await this.loadFlowers();
    },
  },
  computed: {
    CalculateAngiosperm() {
      let changeAngio = 0;
      for (let i = 0; i < this.flowers.length; i++) {
        if (this.flowers[i].isAngiosperm === true) changeAngio++;
      }
      return changeAngio;
    },
    AllFlowersCount() {
      return this.flowers.length;
    },
  },
};
</script>

<template>
  <h3>Nyitvatermok: {{ CalculateAngiosperm }}</h3>
  <h3>Osszes Virag: {{ AllFlowersCount }}</h3>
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
        <td><button @click="Delete(flower.id)">Delete</button></td>
      </tr>
    </tbody>
  </table>

  <form @submit.prevent="CreateFlowers">
    <label for="name">Nev</label>
    <input type="text" name="name" v-model="newFLower.name" required />

    <label for="color">color</label>
    <input type="text" name="color" v-model="newFLower.color" required />

    <label for="image">Image</label>
    <input type="text" name="image" v-model="newFLower.image" required />

    <label for="isangiosperm">isangiosperm</label>
    <input
      type="checkbox"
      name="isangiosperm"
      v-model="newFLower.isAngiosperm"
      required
    />

    <button>Bekuldes</button>
  </form>
</template>
