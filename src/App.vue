<template>
  <div>
    <div style="margin-bottom: 15px">
      <button v-if="!beverageStore.user" @click="handleLogin">
        Sign in with Google
      </button>

      <div v-else>
        <p>
          Signed in as:
          {{ beverageStore.user.displayName || beverageStore.user.email }}
        </p>
        <button @click="handleLogout">Sign out</button>
      </div>
    </div>

    <Beverage :isIced="beverageStore.currentTemp === 'Cold'" />

    <ul>
      <li>
        <template v-for="temp in beverageStore.temps" :key="temp">
          <label>
            <input
              type="radio"
              name="temperature"
              :id="`r${temp}`"
              :value="temp"
              v-model="beverageStore.currentTemp"
            />
            {{ temp }}
          </label>
        </template>
      </li>
    </ul>

    <ul>
      <li>
        <template v-for="b in beverageStore.bases" :key="b.id">
          <label>
            <input
              type="radio"
              name="bases"
              :id="`r${b.id}`"
              :value="b"
              v-model="beverageStore.currentBase"
            />
            {{ b.name }}
          </label>
        </template>
      </li>
    </ul>

    <ul>
      <li>
        <template v-for="s in beverageStore.syrups" :key="s.id">
          <label>
            <input
              type="radio"
              name="syrups"
              :id="`r${s.id}`"
              :value="s"
              v-model="beverageStore.currentSyrup"
            />
            {{ s.name }}
          </label>
        </template>
      </li>
    </ul>

    <ul>
      <li>
        <template v-for="c in beverageStore.creamers" :key="c.id">
          <label>
            <input
              type="radio"
              name="creamers"
              :id="`r${c.id}`"
              :value="c"
              v-model="beverageStore.currentCreamer"
            />
            {{ c.name }}
          </label>
        </template>
      </li>
    </ul>

    <input
      type="text"
      placeholder="Beverage Name"
      v-model="beverageStore.currentName"
    />

    <button @click="handleMakeBeverage" :disabled="!beverageStore.user">
      🍺 Make Beverage
    </button>

    <p v-if="message">{{ message }}</p>

    <div
      v-if="
        beverageStore.user &&
        beverageStore.beverages.filter(
          (b) => b.uid === beverageStore.user?.uid
        ).length > 0
      "
    >
      <h3>Saved Beverages</h3>
      <ul>
        <li
          v-for="bev in beverageStore.beverages.filter(
            (b) => b.uid === beverageStore.user?.uid
          )"
          :key="bev.id"
        >
          <label>
            <input
              type="radio"
              name="savedBeverage"
              :value="bev"
              v-model="beverageStore.currentBeverage"
              @change="beverageStore.showBeverage(bev)"
            />
            {{ bev.name }}
          </label>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import Beverage from "./components/Beverage.vue";
import { useBeverageStore } from "./stores/beverageStore";

const beverageStore = useBeverageStore();
const message = ref("");

async function handleMakeBeverage() {
  message.value = await beverageStore.makeBeverage();
}

async function handleLogin() {
  message.value = await beverageStore.login();
}

async function handleLogout() {
  message.value = await beverageStore.logout();
}
</script>

<style lang="scss">
body,
html {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  background-color: #6e4228;
  background: linear-gradient(to bottom, #6e4228 0%, #956f5a 100%);
}

ul {
  list-style: none;
}
</style>