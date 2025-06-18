<template>
  <section class="services">
    <div class="services-container">
      <!-- Left Column -->
      <div class="services-left">
        <h2 class="services-title">Services Near you</h2>
        <p class="services-subtitle">Trending Jobs</p>
      </div>

      <!-- Services Grid -->
      <div class="services-grid">
        <div class="services-column">
          <a href="#" class="service-link">Plumbing Repair</a>
          <a href="#" class="service-link">Air Conditioner Repair</a>
          <a href="#" class="service-link">Furniture Assembly</a>
          <a href="#" class="service-link">TV Wall Mounting</a>
          <a href="#" class="service-link">House Cleaning</a>
          <a href="#" class="service-link">Toilet & Faucet Installation</a>
        </div>
        
        <div class="services-column">
          <a href="#" class="service-link">Pest Control</a>
          <a href="#" class="service-link">Door Lock Repair</a>
          <a href="#" class="service-link">Carpentry Services</a>
          <a href="#" class="service-link">Painting & Wall Repair</a>
          <a href="#" class="service-link">Gutter Cleaning</a>
          <a href="#" class="service-link">Electrical Work</a>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'ServicesSection'
}
</script>

<style scoped>
/* Services Section */
.services {
  padding: 4rem 0;
}

.services-container {
  max-width: 1800px;
  margin: 0 auto;
  display: grid;
  padding-left: 70px;
  padding-right: 80px;
  grid-template-columns: 1fr 2fr;
  gap: 100px;
  align-items: start;
}

.services-title {
  font-size: 28px;
  font-weight: 600;
  color: #252525;
  margin-bottom: 25px;
  line-height: 100%;
}

.services-subtitle {
  font-size: 28px;
  color: #666;
  margin: 0;
  font-weight: 600;
}

/* Services Grid */
.services-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  /* gap: 3rem; */
}

.services-column {
  display: flex;
  flex-direction: column;
  gap: 48px;
}

.service-link {
  color: #252525;
  text-decoration: none;
  font-size: 20px;
  font-weight: 500;
  line-height: 100%;
  transition: color 0.2s ease;
}

.service-link:hover {
  color: #4285f4;
}

/* Responsive Design */
@media (max-width: 768px) {
  .services {
    padding: 3rem 0;
  }

  .services-left{
    display: flex;
    gap: 12px;
  }
  
  .services-container {
    grid-template-columns: 1fr;
    gap: 2rem;
    padding: 0 1rem;
  }
  
  .services-grid {
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
  }
  
  .services-column {
    gap: 24px;
  }
  
  .services-title {
    font-size: 20px;
  }
  
  .service-link {
    font-size: 16px;
  }
}

@media (max-width: 480px) {
  .services-container {
    padding: 0 1rem;
  }
  
  .services-title {
    font-size: 20px;
  }
  
  .services-subtitle {
    font-size: 20px;
  }
  
  .service-link {
    font-size: 16px;
    line-height: 25px;
  }
}
</style>