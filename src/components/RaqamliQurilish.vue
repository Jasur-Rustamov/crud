<template>
    <div style="font-family: 'Comfortaa', sans-serif;" class="p-6 bg-gray-50 my-20">
        <div class="container mx-auto">
            <!-- Заголовок -->
            <div class="flex gap-3 items-center mb-10 justify-center md:justify-start">
                <p class="text-2xl sm:text-3xl mt-5 font-semibold tracking-wide text-gray-800 text-center md:text-left">
                    &lt;/ RAQAMLI QURILISH &gt;
                </p>
            </div>

            <!-- Видео-карусель -->
            <Swiper :modules="[Navigation, Autoplay]" :space-between="20" :loop="true"
                :autoplay="{ delay: 3000, disableOnInteraction: false }" :breakpoints="breakpoints" navigation
                class="mySwiper" @swiper="onSwiper">
                <SwiperSlide v-for="(id, i) in videoIds" :key="i">
                    <div class="bg-white rounded-2xl shadow-md w-full h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px] overflow-hidden group transition-all duration-300 hover:shadow-xl"
                        @mouseenter="stopAutoplay" @mouseleave="startAutoplay">
                        <iframe
                            class="w-full h-full rounded-2xl group-hover:scale-105 transition-transform duration-300"
                            :src="`https://www.youtube.com/embed/${id}`" frameborder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowfullscreen></iframe>
                    </div>
                </SwiperSlide>
            </Swiper>
            <div class="mt-20">
                <h1 class="text-3xl font-bold mb-4">Dastur haqida:</h1>
                <p class="text-gray-700 leading-relaxed">
                    Raqamli Qurilish Platformasi qurilish jarayonlarining smeta tuzilishidan obyektning
                    topshirilgungacha bo'lgan barcha jarayonlari uchun mahsus ishlab chiqilgan bo'lib, Qurilish
                    jarayonlari o'ziga hosligi hisobga olingan.
                </p>
                <p class="mt-4 text-gray-700 leading-relaxed">
                    Bundan tashqari, Dasturga qo’shimcha va o’zgartirishlar kiritish xizmati mavjud. Bu xizmatdan
                    foydalanib, “MAHSUS DASTUR” ni premium foydalanuvchi sifati o’zingiz istaganingizdek buyurtma
                    berishingiz mumkin.
                </p>
            </div>

            <!-- Кнопка -->
            <div class="mt-10 flex justify-end">
                <a target="_blank" href="https://raqamliqurilish.uz/"
                    class="px-6 py-2 text-white rounded-full shadow-md bg-black hover:bg-gray-800 transition">
                    Batafsil
                </a>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from "vue";
import { Swiper, SwiperSlide } from "swiper/vue";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const swiperInstance = ref(null);

const videoIds = [
    "UnTPyJSNNz8",
    "fftJjdABaHk",
    "EoAuMsqFE5M",
    "J_oxYRASIgw",
    "iB3WzA4nkH4",
];

const breakpoints = {
    320: { slidesPerView: 1, spaceBetween: 10 },
    640: { slidesPerView: 2, spaceBetween: 15 },
    1024: { slidesPerView: 3, spaceBetween: 20 },
    1280: { slidesPerView: 4, spaceBetween: 20 },
};

const onSwiper = (swiper) => {
    swiperInstance.value = swiper;
};

const stopAutoplay = () => {
    swiperInstance.value?.autoplay?.stop();
};

const startAutoplay = () => {
    swiperInstance.value?.autoplay?.start();
};
</script>

<style>
.swiper-button-next,
.swiper-button-prev {
    color: black;
}
</style>
