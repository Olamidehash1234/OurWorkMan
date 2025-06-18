<template>
  <section class="getting-started">
    <div class="container">
      <!-- Top Section: Tag + Heading -->
      <div class="top-text">
        <div class="testimonials-badge">
          <img src="../../assets/icons/Home/hand.svg" />
          <span>How it works</span>
        </div>
        <h2>Getting Started is Easy</h2>
      </div>

      <!-- Grid Section: Image + Steps -->
      <div class="content-grid">
        <!-- Left Image -->
        <div class="image-side">
          <img
            src="../../assets/image/home/guy-cleaning.png"
            alt="Handyman holding bucket"
          />
        </div>

        <!-- Right Steps -->
        <div class="steps-side">
          <div class="steps-list">
            <div class="step">
              <div class="icon-circle">
                <img src="../../assets/icons/Home/one.svg" alt="" />
              </div>
              <div class="step-text">
                <h3>Select a Service</h3>
                <p>
                  Browse our catalog of professional services and select exactly
                  what you need.
                </p>
              </div>
            </div>

            <div class="step">
              <div class="icon-circle">
                <img src="../../assets/icons/Home/two.svg" alt="" />
              </div>
              <div class="step-text">
                <h3>Book Instantly</h3>
                <p>
                  Set a date and time that fits your schedule. Whether it’s
                  same-day or next week.
                </p>
              </div>
            </div>

            <div class="step">
              <div class="icon-circle">
                <img src="../../assets/icons/Home/three.svg" alt="" />
              </div>
              <div class="step-text">
                <h3>Sit back and Relax</h3>
                <p>
                  Our team handles everything from matching you with a trusted
                  handyman to job updates.
                </p>
              </div>
            </div>
          </div>

          <!-- Buttons -->
          <div class="cta-buttons">
            <button class="btn primary">Sign up for free</button>
            <button class="btn secondary">Join as a handyman</button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.getting-started {
  padding-right: 80px;
  padding-left: 70px;
  margin-top: 120px;
  margin-bottom: 80px;
}

.container {
  max-width: 1800px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  /* gap: 2rem; */
}

.top-text {
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.testimonials-badge {
  display: inline-flex;
  align-items: center;
  background: white;
  border: 0.5px solid #CBD5E1;
  padding: 0.5rem 1rem;
  border-radius: 25px;
  font-weight: 500;
  margin: 0 auto;
  margin-bottom: 20px;
  color: #666;
  font-size: 14px;
  gap: 0.5rem;
  width:fit-content;
}

h2 {
  font-size: 38px;
  font-weight: 600;
  margin-bottom: 50px;
}

.content-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: stretch;
  height: 500px; /* Fixed height */
}

.image-side {
  height: 500px;
}

.image-side img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  background-color: #cde0e1;
  border-radius: 16px;
}

.steps-side {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100%;
  /* overflow-y: auto; Add scroll if content overflows */
}

.step-text{
    /* max-width: 451px; */
}

.steps-list {
  display: flex;
  flex-direction: column;
  gap: 60px;
}

.step {
  display: flex;
  gap: 15px;
  align-items: flex-start;
}

.step-text h3 {
  font-size: 20px;
  font-weight: 500;
  line-height: 24px;
  margin-bottom: 8px;
}

.step-text p {
  font-size: 18px;
  color: #666666;
  line-height: 27px;
}

.cta-buttons {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  width: 100%;
}

.btn {
  width: 100%;
  font-size: 1rem;
  padding: 15px 1.5rem;
  border-radius: 6px;
  cursor: pointer;
  border: none;
  transition: all 0.3s ease;
  white-space: nowrap;
}

.btn.primary {
  background-color: #2646f9;
  color: white;
}

.btn.primary:hover {
  background-color: #1935c9;
}

.btn.secondary {
  border: 2px solid #2646f9;
  background: transparent;
  color: #2646f9;
}

.btn.secondary:hover {
  background-color: #eaf0ff;
}

/* Responsive */
@media (max-width: 1024px) {

  .getting-started {
    padding: 0 16px;
    margin-top: 80px;
    margin-bottom: 60px;
  }

  .testimonials-badge{
    margin-bottom: 0px !important;
  }

  h2{
    margin-bottom: 20px;
    font-size:24px;
  }

  .content-grid {
    height: auto;
    grid-template-columns: 1fr;
  }

  .image-side {
    height: auto; 
  }

  .steps-list{
    gap:26px;
    margin-bottom: 30px;
  }

  .steps h3{
    font-size: 20px;
  }

  .step-text p{
    font-size: 16px;
    line-height: 21px;
  }

  .cta-buttons {
    grid-template-columns: 1fr; /* Stack buttons on mobile */
    width: 100%;
  }
}
</style>
