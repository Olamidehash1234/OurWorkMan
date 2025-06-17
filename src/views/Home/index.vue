<template>
    <Hero />
    <Whychoose />
    <works />
    <Testimonial/>
</template>

<script>
import Hero from './Hero.vue'
import Testimonial from './testimonial.vue';
import Whychoose from './whychoose.vue';
import works from './works.vue'

export default {
    name: 'HomePage',
    components: {
        Hero,
        Whychoose,
        works,
        Testimonial
    }
}
</script>