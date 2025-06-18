<template>
  <div class="modal-overlay">
    <div class="signup-box">
      <span class="close-icon" @click="handleClose">
        <img src="/public/close-icon.png" alt="Close icon" />
      </span>
      <h2>Welcome Back!</h2>
      <form @submit.prevent="handleSubmit">
        <button type="button" @click="signInWithGoogle" class="google">
          <img src="/public/devicon_google.png" alt=" Google Icon" /> Continue with Google
        </button>
        <div class="or-signin">
          <p class="or-sign">OR LOG IN BELOW</p>
          <span class="line"></span>
        </div>
        <div class="form-group">
          <label for="email">Email</label>
          <input id="email" type="text" placeholder="example@gmail.com" v-model="email" />
          <p v-if="emailError">{{ emailError }}</p>
        </div>
        <div class="form-group">
          <label for="password">Password</label>

          <div class="input-icon-wrapper">
            <input :type="showPassword ? 'text' : 'password'" id="password" v-model="password" />
            <span class="eye-icon">
              <img
                :src="showPassword ? '/public/view.png' : '/public/hide.png'"
                height="30px"
                width="30px"
                alt="Toggle password"
                @click="togglePassword"
              />
            </span>
          </div>

          <p v-if="passwordError">{{ passwordError }}</p>
        </div>

        <button type="submit">Continue</button>
        <small
          >Don’t have an account?
          <span><router-link to="/signup">Sign up</router-link> </span></small
        >
      </form>
    </div>
  </div>
</template>
<script>
import supabase from '../../../lib/supabase.js'

export default {
  data() {
    return {
      email: '',
      password: '',
      emailError: '',
      passwordError: '',
      // Password validation pattern: at least 5 characters, one uppercase, one lowercase, one digit, and one special character
      pattern: /^(?=.{5,})(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[\W])/,
      emailValidate: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      showPassword: false,
    }
  },
  methods: {
    handleSubmit() {
      if (!this.email) {
        this.emailError = 'Email is required'
      } else if (!this.emailValidate.test(this.email)) {
        this.emailError = 'Email is not valid'
      } else {
        this.emailError = ''
      }

      if (!this.password) {
        this.passwordError = 'Password is required'
      } else if (!this.pattern.test(this.password)) {
        this.passwordError =
          'Password must be at least 5 characters long, contain one uppercase letter, one lowercase letter, one digit, and one special character'
      } else {
        this.passwordError = ''
        // this.$router.push({ name: 'home' })
        // Redirect to dashboard page
      }

      if (!this.nameError && !this.emailError && !this.passwordError) {
        this.name = ''
        this.email = ''
        this.password = ''
        this.$emit('close')
      }
    },
    handleClose() {
      this.$emit('close')
    },
    togglePassword() {
      this.showPassword = !this.showPassword
    },
    signInWithGoogle() {
      const { error } = supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: 'http://localhost:5173/Dashboard',
        },
      })
    },
  },
}
</script>

<style scoped>
body {
  font-family: Inter, Arial, sans-serif;
  margin: 0;
  padding: 0;
}

.input-icon-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.input-icon-wrapper input {
  width: 100%;
}

.eye-icon {
  position: absolute;
  right: 10px;
  cursor: pointer;
  display: flex;
  align-items: center;
  height: 100%;
  top: 0;
}

.eye-icon img {
  width: 24px;
  height: 24px;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5); /* Dark background */
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.signup-box {
  width: 100%;
  position: relative;
  max-width: 400px;
  margin: 30px auto;
  padding: 32px 28px 24px 28px;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 8px 32px rgba(30, 60, 114, 0.15);
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 1001;
}

.signup-box h2 {
  color: #000000;
  font-family: Inter, Arial, sans-serif;
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 24px;
  letter-spacing: -0.5px;
}

.signup-box form {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.form-group {
  display: flex;
  flex-direction: column;
  margin-bottom: 0;
}

.form-group label {
  font-size: 15px;
  color: #000000;
  margin-bottom: 6px;
  font-weight: 500;
  font-family: Inter, Arial, sans-serif;
}

.form-group input {
  padding: 10px 12px;
  border: 1px solid #bfc9d9;
  border-radius: 6px;
  font-size: 15px;
  outline: none;
  transition: border 0.2s;
  background: #f7faff;
}

.form-group input:focus {
  border: 1.5px solid #2a5298;
  background: #fff;
}

button[type='submit'] {
  margin-top: 10px;
  padding: 12px 0;
  color: #000000;
  font-size: 16px;
  background-color: #ffffff;
  font-weight: 600;
  border: 1px solid #000000;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.2s;
  box-shadow: 0 2px 8px rgba(30, 60, 114, 0.08);
}

button[type='submit']:hover {
  background: #000000;
  color: #ffffff;
}
small {
  color: #666;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 24px; /* 150% */
  letter-spacing: -0.192px;
  font-size: 16px;
  text-align: center;
  font-family: Inter, Arial, sans-serif;
}

small span {
  color: #2a5298;
  cursor: pointer;
  text-decoration: underline;
  font-family: Inter, Arial, sans-serif;
}

p {
  font-size: 14px;
  color: #e71c1c;
  margin-top: 10px;
  font-family: Inter, Arial, sans-serif;
}
.or-sign {
  color: #666;
  font-size: 13px;
  font-weight: 400;
  line-height: normal;
  font-family: Inter, Arial, sans-serif;
  letter-spacing: -0.168px;
}
.or-signin {
  display: flex;
  align-items: center;
  width: 100%;
  margin: 16px 0 18px 0;
}
.or-signin .line {
  flex: 1;
  height: 1px;
  background: #bfc9d9;
  margin: 0 10px;
}

button.google {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 12px 0;
  color: #ffffff;
  font-size: 14px;
  background-color: #000000;
  font-weight: 600;
  border: 1px solid #000000;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.2s;
}
button.google img {
  height: 20px;
  width: auto;
  display: block;
}
.close-icon {
  position: absolute;
  top: 18px;
  right: 18px;
  cursor: pointer;
  z-index: 2;
}

.close-icon img {
  width: 24px;
  height: 24px;
  display: block;
}
</style>
