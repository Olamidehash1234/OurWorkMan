<template>
  <div class="modal-overlay">
    <div class="signup-box">
      <span class="close-icon" @click="handleClose">
        <img src="/public/close-icon.png" alt="Close icon" />
      </span>
      <h2>What type of services are you interested in?</h2>

      <div class="options">
        <button
          v-for="(service, index) in services"
          :key="index"
          :class="['service-btn', selectedService === service ? 'active' : '']"
          @click="selectService(service)" >
          {{ service }}
        </button>
        </div>
      
        <form @submit="handleSubmit">
        <div class="select_subscription">
        <select name="select" id="select">
          <option value="monthly">monthly</option>
          <option value="monthly">3 monthly</option>
          <option value="monthly">6 monthly</option>
          <option value="monthly">1 yearly</option>
        </select>
        </div>
        <p v-if="serviceError">{{ serviceError }}</p>
        <button type="submit">Create my account</button>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      services: [
        'Cleaning',
        'Assemble',
        'Cooking',
        'Home repair',
        'Mounting',
        'Painting',
        'Outdoor chores',
        'Electricity',
      ],
      selectedService: 'Cleaning', // default
      selectedSubscription: 'monthly', // default
      serviceError: '',
    }
  },
  methods: {
    selectService(service) {
      this.selectedService = service
    },
    handleClose() {
      this.$router.push('/')
    },
    handleSubmit(){
      if(!this.selectedSubscription || !this.selectedService ){
        this.serviceError = 'Please select service and subscription';
      }else{
        this.$router.push('/')
      }
  },
}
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
  font-family: Inter, Arial, sans-serif;
}

.close-icon img {
  width: 24px;
  height: 24px;
}

h2 {
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 24px;
  font-family: Inter, Arial, sans-serif;
  color: #111;
}

.options {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.service-btn {
  padding: 8px 16px;
  border: 2px solid black;
  background: transparent;
  border-radius: 999px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s ease;
}

.service-btn.active {
  background: black;
  color: white;
}
.select_subscription select {
  width: 100%;
  padding: 10px 14px;
  border: 1.5px solid #bfc9d9;
  border-radius: 6px;
  background: #f7faff;
  font-size: 15px;
  color: #222;
  outline: none;
  margin-top: 12px;
  margin-bottom: 18px;
  transition: border 0.2s;
  font-family: Inter, Arial, sans-serif;
  box-shadow: 0 1px 2px rgba(30, 60, 114, 0.04);
  cursor: pointer;
}

.select_subscription select:focus {
  border: 1.5px solid #2a5298;
  background: #fff;
}

.select_subscription {
  width: 100%;
  margin-top: 18px;
  margin-bottom: 10px;
  position: relative;
}
button[type="submit"] {
  width: 100%;
  padding: 12px;
  background: black;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease;
}
button[type="submit"]:hover {
  background: #333;
}
p{
  color: red;
  font-size: 14px;
  margin-top: 12px;
  text-align: center;
  font-family: Inter, Arial, sans-serif;
}
form{
  width: 100%;
}
</style>
