<template>
  <div class="modal-overlay">
    <div class="signup-box">
      <span class="close-icon" @click="handleClose">
        <img src="/public/close-icon.png" alt="Close icon" />
      </span>

      <div class="onboarding-container">
        <!-- <h2>OurWorkMan</h2> -->
        <h2>What would you like to do on OurWorkman?</h2>
        <p>Select an option</p>

        <div class="card-group">
          <div class="option-card customer" @click="goTo('customer')">
            <div class="icon">
              <img src="/public/purpose_customer.png" alt="Customer Icon" />
            </div>
            <div class="text">
              <strong>I’m a Customer</strong>
              <p>To book a workman</p>
            </div>
            <span class="arrow">
              <img src="/public/right-arrow.png" alt="" />
            </span>
          </div>

          <div class="option-card workman" @click="goTo('workman')">
            <div class="icon">
              <img src="/public/purpose_workman.png" alt="  Workman Icon" />
            </div>
            <div class="text">
              <strong>I’m a Workman</strong>
              <p>To offer my services</p>
            </div>
            <span class="arrow">
              <img src="/public/right-arrow.png" alt="" />
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  methods: {
    goTo(type) {
      if (type === 'customer') {
        this.$emit('close')
        this.$emit('show-otp')
      } else if (type === 'workman') {
        this.$emit('close')
        this.$emit('show-workman')
      }
    },
    handleClose() {
      this.$emit('close')
    }
  },
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.signup-box {
  background: #fff;
  padding: 32px 28px 24px;
  border-radius: 16px;
  max-width: 400px;
  width: 100%;
  box-shadow: 0 8px 32px rgba(30, 60, 114, 0.15);
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
}

/* Close Icon */
.close-icon {
  position: absolute;
  top: 18px;
  right: 18px;
  cursor: pointer;
}

.close-icon img {
  width: 24px;
  height: 24px;
}
/* .onboarding-container {
  max-width: 400px;
  margin: auto;
  padding: 40px 24px;
  font-family: Inter, sans-serif;
  background: #fff;
  text-align: left;
} */

h2 {
  font-size: 20px;
  font-weight: 700;
  color: #111;
  margin-bottom: 12px;
  font-family: Inter, Arial, sans-serif;
}

/* h3 {
  font-size: 16px;
  font-weight: 500;
  color: #222;
  margin-bottom: 4px;
  font-family: Inter, Arial, sans-serif;
} */

p {
  font-size: 14px;
  color: #444;
  margin-bottom: 24px;
}

.card-group {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.option-card {
  flex: 1;
  background: #f2f2f2;
  padding: 10px;
  border-radius: 12px;
  position: relative;
  min-width: 160px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: box-shadow 0.3s ease;
}

.option-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.option-card .icon {
  font-size: 24px;
  margin-bottom: 12px;
}

.icon {
  background-color: #f7f7f7;
  width: 100%;
  text-align: center;
}
.option-card .text {
  margin-top: 5px;
}
.option-card .text strong {
  font-size: 14px;
  color: #000;
  font-family: Inter, Arial, sans-serif;
}

.option-card .text p {
  font-size: 12px;
  color: #555;
  margin-top: 4px;
  font-family: Inter, Arial, sans-serif;
}

.option-card .arrow {
  position: absolute;
  right: 12px;
  bottom: 40px;
  font-size: 18px;
  color: #333;
}
.option-card .arrow img {
  width: 22px;
  height: 22px;
  display: block;
}
/* Specific colors */
.customer {
  background: #cde0e1;
}

.workman {
  background: #f0e3ec;
}
</style>
