<template>
    <Hero />
    <Whychoose />
    <works />
    <Testimonial/>
    <services />
</template>

<script>
import Hero from './Hero.vue'
import Testimonial from './testimonial.vue';
import Whychoose from './whychoose.vue';
import works from './works.vue'
import service from './services.vue'

export default {
    name: 'HomePage',
    components: {
        Hero,
        Whychoose,
        works,
        Testimonial,
        service
    }
}
</script>