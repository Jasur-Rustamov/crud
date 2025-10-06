<template>
    <div style="font-family: 'Comfortaa', sans-serif;" class="p-6 bg-gray-50 my-20">
        <!-- Заголовок -->
        <div class="container mx-auto px-4">
            <div class="flex gap-3 items-center mb-10">
                <div class="flex gap-3 mt-10 items-center">
                    <img src="../assets/insel.jpg" class="w-32" alt="logo" />
                </div>
            </div>

            <!-- Видео-слайдер (рендерим только на клиенте чтобы избежать SSR-ошибок) -->
            <!-- <div v-if="isClient">
                <Swiper :modules="[Navigation, Autoplay]" :space-between="20" :loop="true"
                    :autoplay="{ delay: 3000, disableOnInteraction: false }" :breakpoints="breakpoints" navigation
                    class="rounded-2xl">
                    <SwiperSlide v-for="(v, i) in videos" :key="i">
                        <div
                            class="bg-white rounded-2xl shadow-md overflow-hidden group transition-all duration-300 hover:shadow-xl">
                            <video controls playsinline preload="metadata"
                                class="w-full h-[400px] object-cover rounded-2xl group-hover:scale-105 transition-transform duration-300">
                                <source :src="v" type="video/mp4" />
                                Ваш браузер не поддерживает видео.
                            </video>
                        </div>
                    </SwiperSlide>
                </Swiper>
            </div> -->

            <!-- Текст -->
            <div class="mt-20">
                <h1 class="text-3xl font-bold mb-4">Dastur haqida:</h1>
                <p class="text-gray-700 leading-relaxed">
                    INSELL Savdo Platformasi 15 turdagi savdo do'konlari ish jarayonlari uchun
                    mahsus ishlab chiqilgan bo'lib, barcha yo'nalishlarni o'ziga hosligi hisobga
                    olingan. Boshqa savdo dasturlaridan farqli INSELL Savdo Platformasi shablon emas.
                </p>
                <p class="mt-4 text-gray-700 leading-relaxed">
                    Bundan tashqari, Dasturga qo'shimcha va o'zgartirishlar kiritish xizmati mavjud.
                    Bu xizmatdan foydalanib, "MAHSUS DASTUR"ni premium foydalanuvchi sifati
                    o'zingiz istaganingizdek buyurtma berishingiz mumkin.
                </p>

            </div>

            <!-- Кнопка -->
            <div class="mt-10 flex justify-end">
                <a target="_blank" href="https://insell.uz/"
                    class="px-6 py-2 text-white rounded-full shadow-md bg-black hover:bg-gray-800 transition">
                    Batafsil
                </a>
            </div>
        </div>
    </div>
</template>
<!-- 
<script setup>
import { ref, onMounted } from "vue";
import { Swiper, SwiperSlide } from "swiper/vue";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

// import inselV1 from "../video/inselV1.mp4";
// import inselV2 from "../video/inselV2.mp4";
// import inselV3 from "../video/inselV3.mp4";
// import inselV4 from "../video/inselV4.mp4";
// import inselV5 from "../video/inselV5.mp4"; // если нет — .filter(Boolean) уберёт undefined

// const videos = [inselV1, inselV2, inselV3, inselV4, inselV5].filter(Boolean);

/* Адаптивные настройки: 1 слайд на мелких экранах, 2 на средних, 4 на больших */
const breakpoints = {
    320: { slidesPerView: 1 },
    640: { slidesPerView: 2 },
    1024: { slidesPerView: 4 },
};

/* Для предотвращения ошибок в SSR (Nuxt и т.п.) — рендерим Swiper только на клиенте */
const isClient = ref(false);
onMounted(() => {
    isClient.value = true;
});
</script>

<style>
/* Цвет стрелок */
.swiper-button-next,
.swiper-button-prev {
    color: black;
    /* поменяй на white если фон темный */
}
</style> -->
