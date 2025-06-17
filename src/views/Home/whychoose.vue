<template>
  <section class="why-choose">
    <div class="container">
      <!-- Left Text Content -->
      <div class="text-side">
        <button class="tag">
          <img src="../../assets/icons/Home/gps.svg" alt="" /> Why OurWorkMan?
        </button>
        <h2>Why Choose <span>OurWorkMan</span></h2>
        <p>
          We’re not just another handyman platform — we’re built for trust,
          speed, and support that actually delivers. Here’s why thousands count
          on us daily
        </p>
      </div>

      <!-- Right Features Grid -->
      <div class="features-grid">
        <div class="feature-box">
          <div class="icon-container">
            <img src="../../assets/icons/Home/team.svg" alt="Vetted Icon" />
          </div>
          <h3>Vetted Professional</h3>
          <p>
            All handymen are identity-verified, skill-tested, and
            quality-assured
          </p>
        </div>

        <div class="feature-box">
          <div class="icon-container">
            <img src="../../assets/icons/Home/lock.svg" alt="Payments Icon" />
          </div>
          <h3>Secured Payments</h3>
          <p>Transparent pricing and secure online payments, always</p>
        </div>

        <div class="feature-box">
          <div class="icon-container">
            <img src="../../assets/icons/Home/wifi.svg" alt="Booking Icon" />
          </div>
          <h3>Instant Booking and Updates</h3>
          <p>Schedule services with just a few taps and track every job live</p>
        </div>

        <div class="feature-box">
          <div class="icon-container">
            <img src="../../assets/icons/Home/team.svg" alt="Support Icon" />
          </div>
          <h3>Dedicated Support Team</h3>
          <p>
            Our responsive in-house support team is available around the clock
            to resolve issues, answer questions
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.why-choose {
  margin-top: 120px;
  padding-left: 70px;
  padding-right: 80px;
}

.container {
  max-width: 1800px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 2rem;
  align-items: flex-start;
}

.text-side {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  max-width: 377px;
}

.text-side .tag {
  display: flex;
  font-size: 14px;
  background-color: #ffffff;
  border: 1px solid #CBD5E1;
  padding: 8px;
  border-radius: 999px;
  padding: 0.25rem 0.75rem;
  width: fit-content;
  cursor: default;
  align-items: center;
  gap: 4px;
}

.text-side h2 {
  font-size: 38px;
  font-weight: 600;
  line-height: 57px;
}

.text-side p {
  font-size: 20px;
  color: #666666;
  line-height: 30px;
}

.features-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.feature-box {
  background-color: #ffffff;
  padding: 1.5rem;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.icon-container {
  width: 64px;
  height: 64px;
  background-color: #F8FAFC;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 10px;
}

.feature-box img {
  width: 32px;
  height: 32px;
  margin-bottom: 0;
}

.feature-box h3 {
  font-size: 20px;
  font-weight: 500;
  line-height: 28px;
  color: #252525;
}

.feature-box p {
  font-size: 0.95rem;
  color: #666666;
  line-height: 24px;
}

/* Responsive Design */
@media (max-width: 1024px) {
  .container {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .text-side {
    align-items: center;
  }

  .features-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 640px) {
  .features-grid {
    grid-template-columns: 1fr;
  }

  .feature-box {
    align-items: center;
  }

  .feature-box img {
    margin-bottom: 0.5rem;
  }

  .text-side h2 {
    font-size: 1.75rem;
  }
}
</style>
