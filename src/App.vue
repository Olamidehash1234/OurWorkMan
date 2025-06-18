<template>
  <div>
    <!-- Main content -->
    <router-view></router-view>
    <Footer />
    
    <!-- Modals -->
    <Login v-if="showLoginModal" @close="closeLoginModal" />
    <Signup v-if="showSignupModal" @close="closeSignupModal" @show-purpose="showPurposeModal = true" />
    <SignUpPurpose 
      v-if="showPurposeModal" 
      @close="showPurposeModal = false"
      @show-otp="showOtpModal = true"
      @show-workman="showWorkmanModal = true"
    />
    <OtpVerification v-if="showOtpModal" @close="showOtpModal = false" />
  </div>
</template>

<script>
import Footer from './components/Footer.vue'
import Login from './views/auth/Login.vue'
import Signup from './views/auth/Signup.vue'
import SignUpPurpose from './views/auth/SignUpPurpose.vue'
import OtpVerification from './views/auth/OtpVerification.vue'

export default {
  name: 'App',
  components: {
    Footer,
    Login,
    Signup,
    SignUpPurpose,
    OtpVerification
  },
  data() {
    return {
      showLoginModal: false,
      showSignupModal: false,
      showPurposeModal: false,
      showOtpModal: false,
      showWorkmanModal: false
    }
  },
  methods: {
    openLoginModal() {
      this.showLoginModal = true
    },
    closeLoginModal() {
      this.showLoginModal = false
    },
    openSignupModal() {
      this.showSignupModal = true
    },
    closeSignupModal() {
      this.showSignupModal = false
    }
  },
  provide() {
    return {
      openLoginModal: this.openLoginModal,
      openSignupModal: this.openSignupModal
    }
  }
}
</script>

<style>
</style>
