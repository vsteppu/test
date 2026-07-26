<template>
    <div
        class="relative z-10 w-[min(720px,calc(100%-40px))] px-5 pt-22.5 pb-8 md:px-5 md:pt-[16vh] md:pb-65 xl:w-[min(900px,calc(100%-80px))] xl:pt-[17vh] xl:pr-0 xl:pb-[170px] xl:pl-[70px]"
    >
        <h1
            class="mb-4 max-w-190 uppercase font-[Cardo,Georgia,serif] text-6/Users/vurado/Desktop/main_characters/LevelUp-System-App/src/components/side-tab.vuexl leading-[1.15]"
        >
            {{ heroSlides[0].title }}
        </h1>
        <p class="mb-6 max-w-[720px] text-lg leading-[1.7] text-white/90">
            {{ heroSlides[0].text }}
        </p>
        <a
            href="#"
            class="inline-flex w-fit border-b-2 border-current pb-1.5 leading-none text-white"
            >Află detalii</a
        >
    </div>

    <div
        class="relative z-10 grid grid-cols-1 gap-4 px-5 pb-8 md:absolute md:right-5 md:bottom-10 md:left-5 md:grid-cols-2 md:px-0 md:pb-0 xl:left-auto xl:right-[70px] xl:grid-cols-[repeat(2,minmax(220px,320px))]"
    >
        <article
            v-for="slide in heroSlides.slice(1)"
            :key="slide.title"
            class="min-h-[190px] bg-cover bg-center p-6"
            :style="{
                backgroundImage: `linear-gradient(#0008, #0008), url(${slide.image})`,
            }"
        >
            <h2 class="mb-2 font-[Cardo,Georgia,serif] text-[25px] leading-[1.18] text-white">
                {{ slide.title }}
            </h2>
            <p class="mb-3.5 text-[13px] leading-[1.55] text-white/85">
                {{ slide.text }}
            </p>
            <a
                href="#"
                class="inline-flex w-fit border-b-2 border-current pb-1.5 leading-none text-white"
            >
                Află detalii
            </a>
        </article>
    </div>
</template>
<script setup>
import { heroSlides } from "@/stores/storage.js";
</script>
