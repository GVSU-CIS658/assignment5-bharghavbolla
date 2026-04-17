import { defineStore } from "pinia";
import {
  BaseBeverageType,
  CreamerType,
  SyrupType,
  BeverageType,
} from "../types/beverage";
import tempretures from "../data/tempretures.json";
import { db, auth, provider } from "../firebase";
import { collection, getDocs, setDoc, doc } from "firebase/firestore";
import { signInWithPopup, signOut } from "firebase/auth";

type BeverageUser = {
  uid: string;
  displayName: string | null;
  email: string | null;
};

export const useBeverageStore = defineStore("BeverageStore", {
  state: () => ({
    temps: tempretures,
    currentTemp: tempretures[0],
    bases: [] as BaseBeverageType[],
    currentBase: null as BaseBeverageType | null,
    syrups: [] as SyrupType[],
    currentSyrup: null as SyrupType | null,
    creamers: [] as CreamerType[],
    currentCreamer: null as CreamerType | null,
    beverages: [] as BeverageType[],
    currentBeverage: null as BeverageType | null,
    currentName: "",
    user: null as BeverageUser | null,
  }),

  actions: {
    async init() {
      const baseSnap = await getDocs(collection(db, "bases"));
      this.bases = baseSnap.docs.map((d) => d.data() as BaseBeverageType);

      const creamerSnap = await getDocs(collection(db, "creamers"));
      this.creamers = creamerSnap.docs.map(
        (d) => d.data() as CreamerType
      );

      const syrupSnap = await getDocs(collection(db, "syrups"));
      this.syrups = syrupSnap.docs.map((d) => d.data() as SyrupType);

      const bevSnap = await getDocs(collection(db, "beverages"));
      this.beverages = bevSnap.docs.map(
        (d) => d.data() as BeverageType
      );

      this.currentBase = this.bases[0] || null;
      this.currentCreamer = this.creamers[0] || null;
      this.currentSyrup = this.syrups[0] || null;
    },

    async login() {
      try {
        const result = await signInWithPopup(auth, provider);
        this.user = {
          uid: result.user.uid,
          displayName: result.user.displayName,
          email: result.user.email,
        };
        return "Login successful!";
      } catch (error) {
        return "Google login failed.";
      }
    },

    async logout() {
      await signOut(auth);
      this.user = null;
      this.currentBeverage = null;
      return "Logged out successfully!";
    },

    // ✅ UPDATED: duplicates allowed
    async makeBeverage() {
      if (!this.user) {
        return "Please login first!";
      }

      if (
        !this.currentName ||
        !this.currentBase ||
        !this.currentCreamer ||
        !this.currentSyrup ||
        !this.currentTemp
      ) {
        return "Please complete all beverage options and the name before making a beverage.";
      }

      const newBeverage = {
        id: crypto.randomUUID(),
        name: this.currentName,
        temp: this.currentTemp,
        base: this.currentBase,
        creamer: this.currentCreamer,
        syrup: this.currentSyrup,
        uid: this.user.uid,
        userEmail: this.user.email,
      } as BeverageType;

      await setDoc(doc(db, "beverages", newBeverage.id), newBeverage);

      this.beverages.push(newBeverage);
      this.currentBeverage = newBeverage;

      return `Beverage ${this.currentName} made successfully!`;
    },

    showBeverage(beverage: BeverageType) {
      this.currentBeverage = beverage;
      this.currentName = beverage.name;
      this.currentTemp = beverage.temp;
      this.currentBase = beverage.base;
      this.currentCreamer = beverage.creamer;
      this.currentSyrup = beverage.syrup;
    },
  },
});