<template>
  <div class="modal-overlay">
    <div class="signup-box">
      <span class="close-icon" @click="handleClose">
        <img src="/public/close-icon.png" alt="Close icon" />
      </span>

      <h3>We emailed you a code</h3>
      <h4>Enter the verification code sent to <b>example@gmail.com</b></h4>

       <form @submit.prevent="submitOtp">
        <div class="form-group">
           <input
            v-for="(digit, idx) in otp"
            :key="idx"
            ref="otpInputs"
            type="text"
            maxlength="1"
            class="otp-input"
            v-model="otp[idx]"
            @input="onInput(idx, $event)"
            @keydown.backspace="onBackspace(idx, $event)"
            autocomplete="one-time-code"  />
          
        </div>
        <p v-if="error" class="error">{{ error }}</p>
         <button type="submit">Verify</button>
      </form>

      <small>Didn’t get your code? <span>Send a new code </span></small>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
       otp: ['', '', '', '', '', ''],
      error: ''
    }
  },

    methods: {
    onInput(idx, e) {
      const value = e.target.value.replace(/[^0-9]/g, '');
      this.otp[idx] = value;
      if (value && idx < 5) {
        this.$refs.otpInputs[idx + 1].focus();
      }
    },
    onBackspace(idx, e) {
      if (!this.otp[idx] && idx > 0) {
        this.$refs.otpInputs[idx - 1].focus();
      }
    },
    submitOtp() {
      if (this.otp.join('').length !== 6) {
        this.error = 'Please enter the 6-digit code.';
      } else {
        this.error = '';
        // Handle OTP verification here
        // alert('OTP submitted');
        // this.$router.push({ name: 'services' }); // Redirect to home page
      }
    },
    resendOtp() {
      // Handle resend logic here
      alert('OTP resent!');
    },
     handleClose() {
      this.$emit('close')
    },
  }

}
</script>

<style scoped>
/* Layout Wrappers */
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

/* Typography */
h3 {
  font-size: 24px;
  font-weight: 600;
  color: #252525;
  text-align: center;
   font-family: Inter, Arial, sans-serif;
  margin-bottom: 8px;
}

h4 {
  font-size: 18px;
  font-weight: 300;
  color: #666;
  text-align: center;
  margin-bottom: 20px;
  line-height: 1.4;
  padding: 0, 5px;
   font-family: Inter, Arial, sans-serif;
}

h4 b {
  font-weight: 600;
  color: #252525;
   font-family: Inter, Arial, sans-serif;
}

small {
  font-size: 14px;
  color: #666;
  margin-top: 16px;
  text-align: center;
  display: block;
   font-family: Inter, Arial, sans-serif;
}

small span {
  color: #2a5298;
  cursor: pointer;
  text-decoration: underline;
   font-family: Inter, Arial, sans-serif;
}

/* OTP Inputs */
.form-group {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin-bottom: 12px;
  width: 100%;
}

.otp-input {
  width: 44px;
  height: 48px;
  font-size: 20px;
  text-align: center;
  border: 1.5px solid #bfc9d9;
  border-radius: 6px;
  background: #f7faff;
  outline: none;
  transition: all 0.2s ease;
}

.otp-input:focus {
  border-color: #2a5298;
  background: #fff;
}

/* Error Message */
.error {
  color: #e71c1c;
  font-size: 14px;
  text-align: center;
  margin-bottom: 12px;
  font-family: Inter, Arial, sans-serif;
}

/* Submit Button */
button[type='submit'] {
  background-color: #000000;
  color: #ffffff;
  font-size: 16px;
  font-weight: 600;
  padding: 12px 0;
  width: 100%;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.2s ease;
  border: 1px solid #000000;
   font-family: Inter, Arial, sans-serif;
}

button[type='submit']:hover {
 background: #292929;
  color: #ffffff;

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

</style>