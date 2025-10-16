<template>
  <div class="bg-slate-100 min-h-screen font-sans text-slate-800">
    <div class="container mx-auto p-4 sm:p-6 lg:p-8">
      <header
        class="bg-white shadow-lg rounded-xl p-6 mb-8 flex justify-between items-center transition-all"
      >
        <h1 class="text-2xl sm:text-3xl font-bold text-indigo-600">
          Student Grouping System
        </h1>
        <div v-if="user" class="flex items-center gap-4">
          <div class="text-right hidden sm:block">
            <p class="font-semibold">{{ user.displayName }}</p>
            <p class="text-sm text-slate-500">Welcome back!</p>
          </div>
          <img
            :src="user.photoURL"
            alt="User Avatar"
            class="w-12 h-12 rounded-full border-2 border-indigo-200 shadow-md"
          />
          <button
            @click="signOutUser"
            class="ml-2 text-slate-500 hover:text-indigo-600 transition-colors"
            title="Sign Out"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
          </button>
        </div>
        <button
          v-else
          @click="signInWithGoogle"
          class="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105"
        >
          Sign in with Google
        </button>
      </header>

      <main v-if="user" class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div class="lg:col-span-1 lg:sticky lg:top-8 self-start">
          <div
            v-if="isAdmin"
            class="bg-white shadow-lg rounded-xl p-6 transition-all border-t-4 border-indigo-500"
          >
            <h2 class="text-2xl font-bold mb-4 flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              Admin Panel
            </h2>
            <div class="space-y-4">
              <div>
                <label class="font-semibold text-slate-600 text-sm"
                  >Group Name</label
                >
                <input
                  v-model="newGroupName"
                  @keyup.enter="createGroup"
                  class="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow"
                  placeholder="e.g., Project Phoenix"
                />
              </div>
              <div>
                <label class="font-semibold text-slate-600 text-sm"
                  >Max Group Size</label
                >
                <input
                  v-model.number="newGroupMaxSize"
                  type="number"
                  class="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow"
                />
              </div>
            </div>
            <button
              @click="createGroup"
              class="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-all duration-300 ease-in-out transform hover:scale-105"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fill-rule="evenodd"
                  d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
                  clip-rule="evenodd"
                />
              </svg>
              Create Group
            </button>
          </div>
          <div
            v-else
            class="bg-white shadow-lg rounded-xl p-6 transition-all border-t-4 border-indigo-500"
          >
            <h2 class="text-2xl font-bold mb-4">Instructions</h2>
            <p class="text-slate-600 leading-relaxed">
              Welcome! View the available groups on the right and click 'Join'.
              You can leave a group at any time to join another.
            </p>
          </div>
        </div>

        <div
          class="lg:col-span-2 bg-white shadow-lg rounded-xl p-6 transition-all border-t-4 border-indigo-500"
        >
          <h2 class="text-2xl font-bold mb-4">Available Groups</h2>
          <div v-if="groups.length === 0" class="text-center py-12">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="mx-auto h-12 w-12 text-slate-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="1"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            <p class="mt-4 text-slate-500">No groups have been created yet.</p>
            <p v-if="isAdmin" class="text-sm text-slate-400">
              Use the admin panel to create one.
            </p>
          </div>
          <div v-else class="space-y-6">
            <div
              v-for="group in groups"
              :key="group.id"
              class="bg-slate-50 border border-slate-200 rounded-lg p-4 transition-all hover:shadow-md hover:border-indigo-300"
            >
              <div class="flex justify-between items-start">
                <h3 class="text-xl font-semibold text-slate-700">
                  {{ group.name }}
                </h3>
                <span
                  class="text-sm font-medium text-indigo-700 bg-indigo-100 px-2.5 py-1 rounded-full"
                  >{{ group.members ? group.members.length : 0 }} /
                  {{ group.max_size }}</span
                >
              </div>

              <div class="mt-3 bg-slate-200 rounded-full h-2.5">
                <div
                  class="bg-indigo-500 h-2.5 rounded-full"
                  :style="{
                    width: `${(group.members.length / group.max_size) * 100}%`,
                  }"
                ></div>
              </div>

              <div
                v-if="group.members && group.members.length > 0"
                class="mt-4 flex items-center"
              >
                <div class="flex -space-x-2 overflow-hidden">
                  <img
                    v-for="member in group.members"
                    :key="member.uid"
                    :src="member.photoURL"
                    :title="member.name"
                    alt="Profile Picture"
                    class="inline-block h-8 w-8 rounded-full ring-2 ring-white"
                  />
                </div>
                <span
                  v-if="group.members.length > 5"
                  class="pl-4 text-sm text-slate-500"
                  >+ {{ group.members.length - 5 }} more</span
                >
              </div>

              <div class="mt-4 flex flex-col sm:flex-row gap-2">
                <button
                  v-if="isUserInThisGroup(group)"
                  @click="leaveGroup(group.id)"
                  class="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105"
                >
                  Leave Group
                </button>
                <button
                  v-else-if="
                    group.members && group.members.length >= group.max_size
                  "
                  disabled
                  class="flex-1 bg-slate-300 cursor-not-allowed text-slate-500 font-bold py-2 px-4 rounded-lg"
                >
                  Group Full
                </button>
                <button
                  v-else
                  @click="joinGroup(group.id)"
                  :disabled="isUserInAnyGroup"
                  class="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-slate-300 disabled:text-slate-500 disabled:cursor-not-allowed text-white font-bold py-2 px-4 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105"
                >
                  Join this Group
                </button>

                <button
                  v-if="isAdmin"
                  @click="deleteGroup(group.id)"
                  class="bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold py-2 px-4 rounded-lg transition-colors flex items-center justify-center sm:w-auto"
                  title="Delete Group"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <p v-else class="text-center text-slate-600 text-xl mt-16">
        Please sign in to view and join groups.
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { db, auth, googleProvider } from "./firebase";
import { signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";
import {
  collection,
  onSnapshot,
  addDoc,
  doc,
  updateDoc,
  arrayUnion,
  getDoc,
  deleteDoc, // 1. Import deleteDoc
} from "firebase/firestore";

// --- STATE MANAGEMENT ---
const user = ref(null);
const groups = ref([]);
const newGroupName = ref("");
const newGroupMaxSize = ref(10);
let unsubscribeFromGroups = null;
const isAdmin = ref(false);

// --- AUTHENTICATION & DATA FETCHING ---
onAuthStateChanged(auth, async (currentUser) => {
  user.value = currentUser;
  if (unsubscribeFromGroups) {
    unsubscribeFromGroups();
  }
  isAdmin.value = false;
  if (currentUser) {
    const adminDocRef = doc(db, "admins", currentUser.uid);
    const adminDocSnap = await getDoc(adminDocRef);
    if (adminDocSnap.exists()) {
      isAdmin.value = true;
    }
    const groupsCollection = collection(db, "groups");
    unsubscribeFromGroups = onSnapshot(groupsCollection, (snapshot) => {
      groups.value = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
    });
  } else {
    groups.value = [];
  }
});

const signInWithGoogle = () => {
  signInWithPopup(auth, googleProvider).catch((error) =>
    console.error("Sign-in error", error)
  );
};
const signOutUser = () => {
  signOut(auth);
};

// --- GROUP MANAGEMENT ---
const createGroup = async () => {
  if (newGroupName.value.trim() === "" || !user.value) return;
  await addDoc(collection(db, "groups"), {
    name: newGroupName.value,
    max_size: newGroupMaxSize.value,
    members: [],
  });
  newGroupName.value = "";
};

const joinGroup = async (groupId) => {
  if (!user.value) return;
  const groupRef = doc(db, "groups", groupId);
  const photo =
    user.value.photoURL ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      user.value.displayName
    )}&background=random&color=fff`;
  await updateDoc(groupRef, {
    members: arrayUnion({
      uid: user.value.uid,
      name: user.value.displayName,
      photoURL: photo,
    }),
  });
};

const leaveGroup = async (groupId) => {
  if (!user.value) return;
  const groupRef = doc(db, "groups", groupId);
  try {
    const groupSnap = await getDoc(groupRef);
    if (groupSnap.exists()) {
      const currentMembers = groupSnap.data().members || [];
      const newMembers = currentMembers.filter(
        (member) => member.uid !== user.value.uid
      );
      await updateDoc(groupRef, {
        members: newMembers,
      });
    }
  } catch (error) {
    console.error("Error leaving group:", error);
  }
};

// 2. Add the new deleteGroup function
const deleteGroup = async (groupId) => {
  // Add a confirmation dialog as a safety measure
  if (
    confirm(
      "Are you sure you want to delete this group? This action cannot be undone."
    )
  ) {
    const groupRef = doc(db, "groups", groupId);
    await deleteDoc(groupRef);
  }
};

// --- COMPUTED & HELPER FUNCTIONS ---
const isUserInAnyGroup = computed(() => {
  if (!user.value) return true;
  return groups.value.some(
    (group) =>
      group.members &&
      group.members.some((member) => member.uid === user.value.uid)
  );
});

const isUserInThisGroup = (group) => {
  if (!user.value || !group.members) return false;
  return group.members.some((member) => member.uid === user.value.uid);
};
</script>
