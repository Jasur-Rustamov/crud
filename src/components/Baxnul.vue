<template>
    <div style="font-family: 'Comfortaa', sans-serif;" class="p-6 bg-gray-50 my-20">
        <!-- Лого -->
        <div class="container mx-auto">
            <div class="flex gap-3 items-center mb-10">
                <img src="../assets/baxnul.jpg" alt="logo" class="w-52" />
            </div>

            <!-- Видео-слайдер -->
            <!-- <Swiper :modules="[Navigation, Autoplay]" :loop="true" :space-between="20"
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
            </Swiper> -->

            <!-- Текст -->
            <div class="mt-20">
                <h1 class="text-3xl font-bold mb-4">Dastur haqida:</h1>
                <p class="text-gray-700 leading-relaxed">
                    Baxnul ERP barcha turdagi ishlab chiqarish korxonalari uchun umumiy va hos yechimlar berilgan
                    dasturdir. 3 hil tarifda 3 xil texnologiyagada foydalanish mumkin.
                </p>
                <p class="mt-4 text-gray-700 leading-relaxed">
                    Bundan tashqari, Dasturga qo’shimcha va o’zgartirishlar kiritish xizmati mavjud. Bu xizmatdan
                    foydalanib, “MAHSUS DASTUR” ni premium foydalanuvchi sifati o’zingiz istaganingizdek buyurtma
                    berishingiz mumkin.
                </p>
            </div>

            <!-- Кнопка -->
            <div class="mt-10 flex justify-end">
                <a target="_blank" href="https://baxnul.uz/"
                    class="px-6 py-2 text-white rounded-full shadow-md transition cursor-pointer bg-black hover:bg-gray-800">
                    Batafsil
                </a>
            </div>
        </div>
    </div>
</template>
<!-- 
<script setup>
import { Swiper, SwiperSlide } from "swiper/vue";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

// import inselV1 from "../video/baxnul1.mp4";
// import inselV2 from "../video/baxnul2.mp4";
// import inselV3 from "../video/baxnul3.mp4";
// import inselV4 from "../video/baxnul4.mp4";
// import inselV5 from "../video/baxnul5.mp4";
// import inselV6 from "../video/baxnul6.mp4";
// import inselV7 from "../video/baxnul7.mp4";
// import inselV8 from "../video/baxnul8.mp4";
// import inselV9 from "../video/baxnul9.mp4";

const videos = [
    inselV1,
    inselV2,
    inselV3,
    inselV4,
    inselV5,
    inselV6,
    inselV7,
    inselV8,
    inselV9,
];

/* Адаптивные настройки */
const breakpoints = {
    320: { slidesPerView: 1 }, // телефоны
    640: { slidesPerView: 2 }, // планшеты
    1024: { slidesPerView: 4 }, // десктоп
};
</script>

<style>
/* Стрелки */
.swiper-button-next,
.swiper-button-prev {
    color: white;
    /* можно заменить на black */
}
</style> -->
