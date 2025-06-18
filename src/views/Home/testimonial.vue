<template>
  <section class="testimonials">
    <div class="testimonials-container">
      <!-- Header -->
      <div class="testimonials-header">
        <div class="testimonials-badge">
          <img src="../../assets/icons/Home/human.svg" />
          <span>Testimonials</span>
        </div>

        <h2 class="testimonials-title">What Our Customers Are Saying</h2>

        <p class="testimonials-subtitle">
          Real stories from people who use OurWorkman to solve real<br />
          problems — faster and with no stress.
        </p>
      </div>

      <!-- Testimonials Carousel -->
      <div class="testimonials-carousel" ref="carousel">
        <div
          class="testimonials-track"
          :style="{
            transform: `translateX(-${currentSlide * (319.6 + 24)}px)`,
          }"
        >
          <div
            v-for="(testimonial, index) in testimonials"
            :key="index"
            class="testimonial-card"
          >
            <div class="testimonial-content">
              <div class="testimonial-avatar">
                <img :src="testimonial.avatar" :alt="testimonial.name" />
              </div>

              <div class="testimonial-info">
                <h4 class="testimonial-name">{{ testimonial.name }}</h4>
                <p class="testimonial-location">{{ testimonial.location }}</p>
              </div>
            </div>

            <blockquote class="testimonial-quote">
              "{{ testimonial.quote }}"
            </blockquote>
          </div>
        </div>
      </div>

      <!-- Navigation Controls -->
      <div class="testimonials-controls">
        <button
          class="control-btn"
          :class="{ active: currentSlide > 0 }"
          @click="prevSlide"
          :disabled="currentSlide === 0"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15 18l-6-6 6-6"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>

        <button
          class="control-btn"
          :class="{ active: currentSlide < maxSlide }"
          @click="nextSlide"
          :disabled="currentSlide >= maxSlide"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9 18l6-6-6-6"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  </section>
</template>

<script>
import { ref, computed } from "vue";
import image from "../../assets/image/home/testimonial.png";

export default {
  name: "TestimonialsSection",
  setup() {
    const currentSlide = ref(0);
    const testimonials = ref([
      {
        name: "Sarah",
        location: "Lagos, Nigeria",
        avatar: image,
        quote:
          "I booked a plumber on OurWorkman and within 30 minutes someone was at my door. I've never had home repairs this smooth. Total game changer!",
      },
      {
        name: "Sarah",
        location: "Lagos, Nigeria",
        avatar: image,

        quote:
          "I booked a plumber on OurWorkman and within 30 minutes someone was at my door. I've never had home repairs this smooth. Total game changer!",
      },
      {
        name: "Sarah",
        location: "Lagos, Nigeria",
        avatar: image,

        quote:
          "I booked a plumber on OurWorkman and within 30 minutes someone was at my door. I've never had home repairs this smooth. Total game changer!",
      },
      {
        name: "Michael",
        location: "Abuja, Nigeria",
        avatar: image,

        quote:
          "The electrician arrived exactly on time and fixed my power issues quickly. Professional service at its best!",
      },
      {
        name: "Aisha",
        location: "Kano, Nigeria",
        avatar: image,
        quote:
          "Amazing service! The carpenter did an excellent job on my kitchen cabinets. Highly recommend OurWorkman!",
      },
    ]);

    const maxSlide = computed(() => testimonials.value.length - 3);

    const nextSlide = () => {
      if (currentSlide.value < maxSlide.value) {
        currentSlide.value++;
      }
    };

    const prevSlide = () => {
      if (currentSlide.value > 0) {
        currentSlide.value--;
      }
    };

    return {
      testimonials,
      currentSlide,
      maxSlide,
      nextSlide,
      prevSlide,
    };
  },
};
</script>

<style scoped>
/* Testimonials Section */
.testimonials {
  background: #fff5e0;
  padding: 5rem 0;
}

.testimonials-container {
  max-width: 1050px;
  margin: 0 auto;
  /* padding: 0 150px; */
}

/* Header */
.testimonials-header {
  text-align: center;
  margin-bottom: 4rem;
}

.testimonials-badge {
  display: inline-flex;
  align-items: center;
  background: white;
  border: 0.5px solid #CBD5E1;
  padding: 0.5rem 1rem;
  border-radius: 25px;
  font-weight: 500;
  margin-bottom: 1.5rem;
  color: #666;
  font-size: 14px;
  gap: 0.5rem;
}

.testimonials-icon {
  color: #fbbf24;
}

.testimonials-title {
  font-size: 38px;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 1rem;
  line-height: 1.2;
}

.testimonials-subtitle {
  font-size: 18px;
  color: #666666;
  line-height: 27px;
  max-width: 600px;
  margin: 0 auto;
}

/* Carousel */
.testimonials-carousel {
  position: relative;
  overflow: hidden;
  margin-bottom: 2rem;
}

.testimonials-track {
  display: flex;
  gap: 32px;
  transition: transform 0.5s ease;
}

.testimonial-card {
  flex: 0 0 319.6px;
  background: #fff;
  border-radius: 16.8px;
  padding: 15px;
  margin-bottom: 20px;
}

.testimonial-content {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.testimonial-avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
}

.testimonial-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.testimonial-info {
  flex: 1;
}

.testimonial-name {
  font-size: 20px;
  font-weight: 500;
  color: #252525;
  margin-bottom: 8px;
}

.testimonial-location {
  font-size: 16px;
  color: #666;
  margin: 0;
}

.testimonial-quote {
  font-size: 18px;
  line-height: 28px;
  color: #666666;
  margin: 0;
}

/* Controls */
.control-btn {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: none;
  background-color: #fff;
  color: #666;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.control-btn.active {
  background-color: #2563eb;
  border: none;
  color: white;
}

.control-btn:hover:not(:disabled) {
  background-color: #2563eb;
  color: white;
}

.control-btn:disabled {
  cursor: not-allowed;
  background-color: #fff;
}

.testimonials-controls {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin: 2rem 0;
}

/* Responsive Design */
@media (max-width: 1024px) {
  .testimonials-grid {
    grid-template-columns: repeat(2, 319.6px);
  }

  .testimonials{
    padding: 60px 0;
  }

  .testimonials-title{
    font-size: 24px;
  }

  .testimonials-subtitle {
    font-size: 18px;
    line-height: 24px;
  }

  .testimonials-track{
    gap: 24px;
  }

  .testimonials-container {
    padding: 0 16px;
  }
}

@media (max-width: 768px) {
  .testimonials-grid {
    grid-template-columns: 319.6px;
  }
}
</style>
