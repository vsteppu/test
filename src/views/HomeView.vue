<template>
    <main class="overflow-hidden bg-white font-[Lato,Arial,sans-serif] text-[#4c4c4c]">
        <section
            class="relative min-h-auto bg-cover bg-center text-white md:min-h-[96vh]"
            :style="{
                backgroundImage: `linear-gradient(#00000061, #00000061), url(${heroSlides[0].image})`,
            }"
        >
            <NavBar />
            <HeroSection />
        </section>

        <section class="mx-auto mt-11 mb-12 w-[min(700px,calc(100%-40px))] md:mt-25 text-gray-950">
            <h2 class="mb-6 text-center text-[30px]">Solicită Oferta</h2>
            <form class="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                <input
                    class="min-h-11 w-full border-0 border-b border-gray-950 bg-transparent outline-0"
                    type="text"
                    placeholder="Numele"
                />
                <input
                    class="min-h-11 w-full border-0 border-b border-gray-950 bg-transparent outline-0"
                    type="tel"
                    placeholder="Telefon"
                />
                <input
                    class="min-h-11 w-full border-0 border-b border-gray-950 bg-transparent outline-0"
                    type="email"
                    placeholder="Email"
                />
                <input
                    class="min-h-11 w-full border-0 border-b border-gray-950 bg-transparent outline-0"
                    type="text"
                    placeholder="Suprafața m2"
                />
                <select
                    class="min-h-11 w-full border-0 border-b border-gray-950 bg-transparent outline-0 md:col-span-2"
                    aria-label="Tipul imobilului"
                >
                    <option>Tipul imobilului</option>
                    <option>Apartament</option>
                    <option>Arhitectură</option>
                    <option>Casă Particulară</option>
                    <option>Spațiu Public</option>
                </select>
                <button class="bg-[#046bd2] px-8 py-3 text-white md:col-span-2" type="button">
                    Trimite
                </button>
            </form>
        </section>

        <section
            class="grid grid-cols-1 items-center gap-11 bg-[#f2f2f2] px-5 py-11 md:px-7 md:py-25 xl:grid-cols-[minmax(0,1fr)_minmax(320px,0.78fr)] xl:gap-[70px] xl:px-[70px]"
        >
            <div>
                <h2
                    class="mb-5 font-[Cardo,Georgia,serif] text-[clamp(34px,4vw,58px)] leading-[1.18] text-[#111]"
                >
                    Experți în design interior și arhitectură, creăm proiecte unice, personalizate,
                    care combină estetica cu funcționalitatea optimă.
                </h2>
                <p class="mb-7 max-w-185 text-base text-[#4c4c4c] md:ml-0 xl:ml-12.5">
                    La HopenArt, combinăm creativitatea cu expertiza tehnică pentru a oferi soluții
                    complete de design și construcții. Ne concentrăm pe crearea de spații unice,
                    personalizate și funcționale, oferind clienților noștri o experiență remarcabilă
                    de la concept până la finalizare, cu rezultate durabile.
                </p>
                <a
                    href="#"
                    class="inline-flex w-fit border-b-2 border-current pb-1.5 leading-none text-[#111]"
                >
                    Află mai multe
                </a>
            </div>
            <img
                class="h-105 w-full object-cover md:h-[min(80vh,760px)]"
                :src="asset('2024/09/22-1024x768.jpg')"
                alt="Interior Hopen Art"
            />
        </section>

        <section class="px-5 py-11 md:px-7 md:py-25 xl:px-17.5">
            <div class="mx-auto mb-10 w-[min(1180px,100%)]">
                <h2
                    class="font-[Cardo,Georgia,serif] text-[clamp(34px,4vw,58px)] leading-[1.18] text-[#111]"
                >
                    Vezi Proiectele Noastre
                </h2>
            </div>
            <div class="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                <a
                    v-for="project in projects"
                    :key="project.title"
                    href="#"
                    class="grid min-h-[400px] place-items-center bg-cover bg-center p-8 text-center text-white transition hover:-translate-y-0.5 hover:brightness-90 hover:contrast-105 md:min-h-[460px] xl:min-h-[700px]"
                    :style="{
                        backgroundImage: `linear-gradient(#0008, #0008), url(${project.image})`,
                    }"
                >
                    <span
                        class="font-[Cardo,Georgia,serif] text-[clamp(30px,3vw,48px)] leading-[1.15]"
                        >{{ project.title }}</span
                    >
                </a>
            </div>
        </section>

        <section class="bg-[#f2f2f2] px-5 py-11 text-center md:px-7 md:py-[70px] xl:px-[70px]">
            <h2
                class="mb-8 font-[Cardo,Georgia,serif] text-[clamp(36px,4vw,60px)] leading-[1.15] font-semibold text-[#111]"
            >
                Recenzii Clienți
            </h2>
            <div class="mx-auto grid w-[min(1180px,100%)] grid-cols-1 gap-7 md:grid-cols-2">
                <blockquote
                    class="m-0 border-l border-[#d8d8d8] bg-white p-8 font-[Cardo,Georgia,serif] text-2xl leading-[1.45] text-[#303030]"
                >
                    Profesionalism, atenție la detalii și o viziune clară pentru fiecare etapă a
                    proiectului.
                </blockquote>
                <blockquote
                    class="m-0 border-l border-[#d8d8d8] bg-white p-8 font-[Cardo,Georgia,serif] text-2xl leading-[1.45] text-[#303030]"
                >
                    Echipa HopenArt a transformat ideile noastre într-un spațiu elegant și
                    funcțional.
                </blockquote>
            </div>
        </section>

        <section
            class="grid grid-cols-1 gap-11 px-5 py-11 md:px-7 md:py-[90px] xl:grid-cols-[30%_1fr] xl:gap-[60px] xl:px-[70px]"
        >
            <div class="pt-2.5">
                <h2
                    class="mb-5 font-[Cardo,Georgia,serif] text-[clamp(34px,4vw,58px)] leading-[1.18] text-[#111]"
                >
                    Ce Servicii Oferim
                </h2>
                <p class="max-w-[740px] text-base text-[#4c4c4c]">
                    Oferim servicii complete de design interior și arhitectură, de la concept la
                    implementare, asigurând soluții personalizate și eficiente.
                </p>
            </div>

            <div class="grid grid-cols-1 gap-7 md:grid-cols-2">
                <article
                    v-for="service in services"
                    :key="service.title"
                    class="border-b border-[#d8d8d8] px-2.5 pt-2.5 pb-7"
                >
                    <h3
                        class="mb-3 font-[Cardo,Georgia,serif] text-[28px] leading-[1.2] text-[#1b1b1b]"
                    >
                        {{ service.title }}
                    </h3>
                    <p class="mb-4.5 text-[15px] text-[#4b4b4b]">{{ service.text }}</p>
                    <a class="text-sm text-[#046bd2]" href="#">Mai Mult</a>
                </article>
            </div>
        </section>

        <section
            class="grid grid-cols-1 items-center gap-11 bg-[#f2f2f2] px-5 py-11 md:px-7 md:py-[100px] xl:grid-cols-[minmax(320px,0.8fr)_1fr] xl:gap-[70px] xl:px-[70px]"
        >
            <img
                class="h-[420px] w-full object-cover md:h-[min(80vh,760px)]"
                :src="asset('2024/09/88-1024x768.jpg')"
                alt="Design interior personalizat"
            />
            <div>
                <h2
                    class="mb-5 font-[Cardo,Georgia,serif] text-[clamp(34px,4vw,58px)] leading-[1.18] text-[#111]"
                >
                    Transformă-ți Spațiul cu Design Personalizat
                </h2>
                <p class="mb-7 max-w-[740px] text-base text-[#4c4c4c] md:ml-0 xl:ml-[50px]">
                    Contactează-ne astăzi pentru a începe transformarea locuinței sau spațiului tău
                    comercial. Oferim soluții inovatoare, personalizate și eficiente pentru a crea
                    un mediu estetic și funcțional.
                </p>
                <a
                    href="#"
                    class="inline-flex w-fit border-b-2 border-current pb-1.5 leading-none text-[#111]"
                    >Mai multe detalii</a
                >
            </div>
        </section>

        <section class="px-5 py-11 text-center md:px-7 md:py-[90px] xl:px-[70px]">
            <h2
                class="mb-8 font-[Cardo,Georgia,serif] text-[clamp(36px,4vw,60px)] leading-[1.15] font-semibold text-[#111]"
            >
                Clienții Noștri
            </h2>
            <div
                class="mx-auto grid w-[min(1180px,100%)] grid-cols-2 items-center gap-7 md:grid-cols-4 xl:grid-cols-7"
            >
                <img
                    v-for="[name, logo] in clientLogos"
                    :key="name"
                    class="mx-auto w-full max-w-[145px] grayscale opacity-80"
                    :src="logo"
                    :alt="name"
                />
            </div>
        </section>

        <footer class="bg-[#050505] text-white/85">
            <div
                class="grid grid-cols-1 items-center gap-6 border-b border-white/15 px-5 py-11 md:px-7 md:py-[70px] xl:grid-cols-[1fr_auto] xl:px-[70px]"
            >
                <div>
                    <h2
                        class="mb-2 font-[Cardo,Georgia,serif] text-[clamp(36px,4vw,60px)] leading-[1.15] font-semibold text-white"
                    >
                        Get in touch with us
                    </h2>
                    <p>Solicită oferta personalizată pentru proiectul tău</p>
                </div>
                <a class="w-fit border border-white/50 px-7 py-3 text-white" href="#"
                    >Contacteză-ne</a
                >
            </div>

            <div
                class="grid grid-cols-1 gap-[70px] px-5 py-11 md:px-7 md:py-[70px] xl:grid-cols-[minmax(280px,0.8fr)_1fr] xl:px-[70px]"
            >
                <div>
                    <h2
                        class="mb-2.5 font-[Cardo,Georgia,serif] text-[34px] leading-[1.15] font-semibold text-white"
                    >
                        Abonează-te
                    </h2>
                    <p>Înscrieți-vă pentru a primi cele mai recente știri și actualizări.</p>
                    <form class="mt-6 grid grid-cols-1 gap-2.5 md:grid-cols-[1fr_auto]">
                        <input
                            class="min-h-11 w-full border-0 border-b border-white/50 bg-transparent text-white outline-0"
                            type="email"
                            placeholder="Adresa de email..."
                        />
                        <button class="bg-[#046bd2] px-8 py-3 text-white" type="button">
                            Submit
                        </button>
                    </form>
                </div>

                <div class="grid grid-cols-1 content-start gap-12 md:grid-cols-2">
                    <nav class="flex flex-col items-start gap-3.5" aria-label="Footer navigation">
                        <a
                            v-for="item in navItems.slice(1)"
                            :key="item"
                            class="transition hover:text-white"
                            href="#"
                        >
                            {{ item }}
                        </a>
                    </nav>
                    <nav class="flex flex-col items-start gap-3.5" aria-label="Social links">
                        <a
                            class="font-[Cardo,Georgia,serif] text-[28px] transition hover:text-white"
                            href="https://t.me/hopenar_md"
                        >
                            Telegram
                        </a>
                        <a
                            class="font-[Cardo,Georgia,serif] text-[28px] transition hover:text-white"
                            href="https://www.instagram.com/hopen_art"
                            >Instagram</a
                        >
                        <a
                            class="font-[Cardo,Georgia,serif] text-[28px] transition hover:text-white"
                            href="https://www.tiktok.com/@hopen.art.md"
                            >Tiktok</a
                        >
                        <a
                            class="font-[Cardo,Georgia,serif] text-[28px] transition hover:text-white"
                            href="https://www.behance.net/Hopearh"
                            >Behance</a
                        >
                    </nav>
                </div>
            </div>

            <p class="m-0 border-t border-white/15 px-5 py-5 text-sm md:px-[70px] md:pb-8">
                Copyright © 2025. Toate drepturile sunt rezervate.
            </p>
        </footer>
    </main>
    <!-- <SideTab/> -->
</template>
<script setup>
import NavBar from '@/components/nav-bar.vue'
import HeroSection from '@/components/hero-section.vue'
import { useSideBar } from '@/composables/side-bar';
import { useRouter, useRoute } from 'vue-router';

import { asset, heroSlides, projects, services, clientLogos } from '@/stores/storage';

const router = useRouter()
const route = useRoute()
console.log('path', route.redirectedFrom);
console.log(document.referrer)

const { openSideBarMenu } = useSideBar()
console.log('openSideBarMenu: ', openSideBarMenu.value);

const navItems = ["Acasă", "Servicii", "Proiecte", "Blog", "Despre Noi", "Contacte"];


</script>
