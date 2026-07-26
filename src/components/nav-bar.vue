<template>
    <header
        class="relative z-10 mx-auto grid w-[calc(100%-40px)] grid-cols-[1fr_auto] items-center gap-4 py-7 md:grid-cols-[170px_1fr_auto] xl:w-[min(100%-80px,1380px)] xl:grid-cols-[210px_1fr_auto_auto] xl:gap-7"
    >
        <a href="#" aria-label="Hopen Art">
            <img
                class="w-35.5 md:w-46.25"
                :src="asset('2024/09/LOGO-ALB-300x57.png')"
                alt="Hopen Art"
            />
        </a>

        <div class="hidden items-center gap-3 text-[13px] md:flex">
            <span class="border-b border-current text-white/85">RO</span>
            <span class="text-white/85">RU</span>
            <span class="text-white/85">EN</span>
        </div>

        <button
            class="flex items-center gap-1.5 font-[Cardo,Georgia,serif] bg-transparent border rounded-full md:px-4 md:py-2"
            type="button"
            @click="toggleSidebarMenu"
        >
            Meniu
            <Bars2Icon class="size-5"/>
        </button>
    </header>
    <SideTab />
</template>
<script setup>
import { Bars2Icon } from '@heroicons/vue/24/solid'
import { useSideBar } from '@/composables/side-bar';
import SideTab from './side-tab.vue'

const { toggleSidebarMenu } = useSideBar()
const asset = (path) => `https://hopenart.md/wp-content/uploads/${path}`;
</script>
