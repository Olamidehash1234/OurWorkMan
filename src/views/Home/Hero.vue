<template>
  <section class="hero-section">
    <div class="hero-content">
      <div class="text-content">
        <div class="testimonials-badge">
          <img src="../../assets/icons/Home/globe.svg" />
          <span>Home help, only a click away</span>
        </div>
        <h1 class="main-heading">
          Book Trusted <span class="highlight">Workmen</span><br />
          for Any Job — <span class="bold">Instantly.</span>
        </h1>
        <p class="description">
          From plumbing to painting, find reliable professionals in your area.
        </p>
        <div class="button-group">
          <button class="btn primary">Explore services →</button>
          <button class="btn secondary">How it works</button>
        </div>
      </div>
      <div class="image-content">
        <img src="../../assets/image/home/cleaning-lady.png" alt="Cleaning lady" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-section {
  max-width: 1800px;
  margin: 0 auto;
  padding: 0;
  padding-left: 70px;
  padding-right: 40px;
}

.hero-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: flex-start;
  gap: 2rem;
}

.text-content {
  display: flex;
  margin-top: 80px;
  flex-direction: column;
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
  width:fit-content;
}

.main-heading {
  font-size: 56px;
  font-weight: 600;
  line-height: 74px;
  margin-bottom: 20px;
}

.main-heading .highlight {
  font-family: 'Instrument Serif', serif;
  font-style: italic;
  color: #2646f9;
  font-weight: 400;
}

.description {
  font-size: 19px;
  color: #555555;
  line-height: 36px;
  margin-bottom: 80px;
}

.button-group {
  display: flex;
  gap: 48px;
}

.btn {
  font-size: 20px;
  padding: 20px 40px;
  border-radius: 8px;
  cursor: pointer;
  border: none;
  transition: all 0.3s ease;
}

.btn.primary {
  background-color: #2563EB;
  color: white;
}

.btn.primary:hover {
  background-color: #1935c9;
}

.btn.secondary {
  border: 2px solid #2646f9;
  color: #2646f9;
  background-color: transparent;
}

.btn.secondary:hover {
  background-color: #e6ebff;
}

.image-content img {
  width: 100%;
}

/* Responsive Styles */
@media (max-width: 1024px) {

  .hero-section {
    padding: 0 16px;
  }

  .main-heading {
    font-size: 31px;
    line-height: 39px;
  }

  .description {
    font-size: 16px;
    line-height: 24px;
    margin-bottom: 40px;
  }
}

@media (max-width: 768px) {
  .hero-content {
    grid-template-columns: 1fr;
    text-align: center;
  }

   .button-group{
    flex-direction: column;
    order: 2;
    gap: 16px;
    width: 100%;
  }

  .testimonials-badge {
    margin: 0 auto;
    margin-bottom: 20px;
  }

  .image-content img {
    max-width: 100%;
    /* margin-top: 2rem; */
  }
}
</style>
