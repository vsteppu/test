<template>
    <transition name="left-slide">
        <nav
            class="w-1/2 p-6 font-[Cardo,Georgia,serif] flex top-0 absolute right-0 z-999 flex-col ml-6 text-3xl text-black h-screen bg-white"
            v-if="openSideBarMenu"
        >
            <div
                @click="toggleSidebarMenu"
                class="flex items-center p-2 border rounded-full  absolute right-0"
            >
                <span class="ml-4 text-2xl">Inchide</span>
                <XMarkIcon
                    class="size-8"
                />
            </div>

            <router-link
                to="/"
                class="w-40 uppercase my-3 ml-4"
            >
                Acasa
            </router-link>

            <router-link
                to="/quests"
                class="w-40 uppercase my-3 ml-4"
            >
                Servicii
            </router-link>

            <router-link
                to="/player"
                class="w-40 uppercase my-3 ml-4"
            >
                Blog
            </router-link>

            <router-link
                to="/player"
                class="w-40 uppercase my-3 ml-4"
            >
                Despre Noi
            </router-link>
        </nav>
    </transition>
    <div
        v-if="openSideBarMenu"
        @click="toggleSidebarMenu"
        class="absolute z-998 top-0 bg-black opacity-50 w-full h-screen"
    />
</template>
<script setup>
import "../assets/left-slide.css";
import { useSideBar } from "@/composables/side-bar";
import { XMarkIcon } from "@heroicons/vue/24/outline";

const { openSideBarMenu, toggleSidebarMenu } = useSideBar();

</script>
