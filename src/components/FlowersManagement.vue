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
  <section class="">
    <header class="flex justify-between items-center p-5">
      <div class="flex items-center gap-4">
        <div
          class="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex justify-center items-center shadow-md shadow-emerald-600/20 shrink-0"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
            />
          </svg>
        </div>
        <div class="flex flex-col">
          <h1 class="text-3xl font-bold">Virágos kert</h1>
          <p class="text-gray-600">
            Botanikus kert növény- és virágnyilvántartó rendszere
          </p>
        </div>
      </div>
      <div class="flex gap-4">
        <h3
          class="uppercase text-gray-700 text-xs bg-white border border-slate-200 rounded-xl px-4 py-2.5 shadow-sm flex items-center gap-3"
        >
          <span class="font-medium tracking-wider">Összes Virág</span>
          <span class="text-xl font-bold">{{ AllFlowersCount }}</span>
        </h3>
        <h3
          class="uppercase text-gray-700 text-xs bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-2.5 shadow-sm flex items-center gap-3"
        >
          <span class="font-medium tracking-wider">Zárvatermők</span>
          <span class="text-xl font-bold">{{ CalculateAngiosperm }}</span>
        </h3>
      </div>
    </header>

    <section class="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <div class="mb-4">
        <h2 class="text-xl font-semibold">Új virág hozzáadása</h2>
        <p class="text-slate-700 text-sm">
          Add meg az új növény adatait a nyilvántartásba vételhez.
        </p>
      </div>

      <form
        @submit.prevent="CreateFlowers"
        class="flex flex-col justify-between gap-5"
      >
        <div class="flex items-center gap-4">
          <div class="flex flex-col gap-2 w-full">
            <label class="uppercase font-bold text-xs text-slate-600" for="name"
              >Virág neve</label
            >
            <input
              class="w-full rounded-xl border border-slate-300 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-900 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none transition"
              type="text"
              name="name"
              v-model="newFLower.name"
              required
            />
          </div>

          <div class="flex flex-col gap-2 w-full">
            <label
              class="uppercase font-bold text-xs text-slate-600"
              for="color"
              >Virág színe</label
            >
            <input
              class="w-full rounded-xl border border-slate-300 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-900 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none transition"
              type="text"
              name="color"
              v-model="newFLower.color"
              required
            />
          </div>

          <div class="flex flex-col gap-2 w-full">
            <label
              class="uppercase font-bold text-xs text-slate-600"
              for="image"
              >Virág kép URL</label
            >
            <input
              class="w-full rounded-xl border border-slate-300 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-900 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none transition"
              type="text"
              name="image"
              v-model="newFLower.image"
              required
            />
          </div>
        </div>

        <div class="flex justify-between">
          <div class="flex justify-center items-center gap-2">
            <input
              type="checkbox"
              name="isangiosperm"
              v-model="newFLower.isAngiosperm"
            />
            <label class="font-bold text-xs text-slate-600" for="isangiosperm"
              >Zárvatermő növény</label
            >
          </div>

          <button
            type="submit"
            class="flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-600/20 cursor-pointer"
          >
            <span class="">+</span> Virág mentése
          </button>
        </div>
      </form>
    </section>

    <table class="">
      <thead class="">
        <tr class="">
          <th>id</th>
          <th>name</th>
          <th>color</th>
          <th>image</th>
          <th>isangiosperm</th>
        </tr>
      </thead>
      <tbody class="">
        <tr v-for="flower in flowers" :key="flower.id" class="">
          <td>{{ flower.id }}</td>
          <td>{{ flower.name }}</td>
          <td>{{ flower.color }}</td>
          <td><img :src="flower.image" :alt="flower.name" /></td>
          <td>{{ flower.isAngiosperm }}</td>
          <td><button @click="Delete(flower.id)">Delete</button></td>
        </tr>
      </tbody>
    </table>
  </section>
</template>
