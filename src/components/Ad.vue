<template>
    <section style="font-family: 'Comfortaa', sans-serif;" class="min-h-[45vh] bg-gray-100 flex flex-col pt-20">
        <h1 class="text-2xl sm:text-3xl md:text-[44px] font-bold mb-10 text-center">Tayyor dasturlar</h1>
        <div>
            <insellUz />
            <hr>
            <RaqamliQurilish />
            <hr>
            <Baxnul />
            <hr>
            <softtextile />
        </div>

    </section>
</template>
<script setup>
import insellUz from "../components/insellUz.vue"
import RaqamliQurilish from "../components/RaqamliQurilish.vue";
import Baxnul from "../components/Baxnul.vue";
import softtextile from "../components/sfottextile.vue";
</script>
