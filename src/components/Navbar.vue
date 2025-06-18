<template>
  <nav class="navbar" :class="{ 'navbar-scrolled': isScrolled }">
    <div class="nav-container">
      <!-- Logo -->
      <div class="nav-logo">
        <router-link to="/">
          <h2>OurWorkMan</h2>
        </router-link>
      </div>

      <!-- Desktop Menu -->
      <ul class="nav-menu" :class="{ active: isMenuOpen }">
        <li class="nav-item">
          <router-link to="/about" class="nav-link">About</router-link>
        </li>
        <li class="nav-item">
          <router-link to="/service" class="nav-link">Services</router-link>
        </li>
        <li class="nav-item">
          <router-link to="/become-workman" class="nav-link">Become a Workman</router-link>
        </li>
      </ul>

      <div class="buttons">
        <div>
          <a href="#" class="login-btn" @click.prevent="openLogin">Login</a>
        </div>
        <div>
          <a href="#" class="signup-btn" @click.prevent="openSignup">Sign up</a>
        </div>
      </div>

      <!-- Mobile Menu Toggle -->
      <div class="nav-toggle" @click="toggleMenu">
        <!-- Hamburger Icon (replace with your icon) -->
        <img src="../assets/icons/Navbar/mobile-menu.svg" alt="">
      </div>
    </div>

    <!-- Mobile Menu Overlay -->
    <div
      class="mobile-overlay"
      :class="{ active: isMenuOpen }"
      @click="closeMenu"
    ></div>

    <!-- Mobile Menu -->
    <div class="mobile-menu" :class="{ active: isMenuOpen }">
      <div class="mobile-menu-header">
        <h3>Menu</h3>
        <button class="close-btn" @click="closeMenu">
          <!-- Close Icon -->
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M18 6L6 18M6 6L18 18"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
      </div>
      <ul class="mobile-nav-list">
        <li><router-link to="/about" @click="closeMenu">About</router-link></li>
        <li><router-link to="/service" @click="closeMenu">Services</router-link></li>
        <li><router-link to="/become-workman" @click="closeMenu">Become a Workman</router-link></li>
        <a href="#" @click.prevent="openLogin">Login</a>
        <a href="#" @click.prevent="openSignup">
          <button class="mobile-signup-btn">Sign up</button>
        </a>
      </ul>
    </div>
  </nav>
</template>

<script>
import { ref, onMounted, onUnmounted, inject } from "vue";

export default {
  name: "Navbar",
  setup() {
    const openLoginModal = inject('openLoginModal')
    const openSignupModal = inject('openSignupModal')
    const isMenuOpen = ref(false);
    const isScrolled = ref(false);

    const toggleMenu = () => {
      isMenuOpen.value = !isMenuOpen.value;
    };

    const closeMenu = () => {
      isMenuOpen.value = false;
    };

    const handleScroll = () => {
      if (window.scrollY > 20) {
        isScrolled.value = true;
      } else {
        isScrolled.value = false;
      }
    };

    // Close menu when clicking outside
    const handleClickOutside = (event) => {
      const mobileMenu = document.querySelector(".mobile-menu");
      const navToggle = document.querySelector(".nav-toggle");

      if (
        isMenuOpen.value &&
        mobileMenu &&
        !mobileMenu.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        closeMenu();
      }
    };

    // Close menu on escape key
    const handleEscapeKey = (event) => {
      if (event.key === "Escape" && isMenuOpen.value) {
        closeMenu();
      }
    };

    onMounted(() => {
      document.addEventListener("click", handleClickOutside);
      document.addEventListener("keydown", handleEscapeKey);
      window.addEventListener("scroll", handleScroll);
    });

    onUnmounted(() => {
      document.removeEventListener("click", handleClickOutside);
      document.removeEventListener("keydown", handleEscapeKey);
      window.removeEventListener("scroll", handleScroll);
    });

    return {
      isMenuOpen,
      isScrolled,
      toggleMenu,
      closeMenu,
      openLogin: openLoginModal,
      openSignup: openSignupModal
    };
  },
};
</script>

<style scoped>
.navbar {
  padding: 0;
  z-index: 1000;
  max-width: 1800px;
  padding-top: 40px;
  padding-bottom: 40px;
  padding-left: 70px;
  padding-right: 80px;
  margin: 0 auto;
  background: transparent;
  border-bottom: 1px solid #E2E8F0;
}

.nav-container {
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.nav-logo h2 {
  color: #000000;
  font-size: 30px;
  letter-spacing: -3%;
  font-weight: 700;
  cursor: pointer;
}

.nav-menu {
  display: flex;
  list-style: none;
  align-items: center;
  gap: 87px;
}

.nav-item {
  position: relative;
}

.buttons {
  display: flex;
  gap: 38px !important;
}

.nav-link {
  color: #252525;
  font-weight: 500;
  transition: color 0.3s ease;
  padding: 0.5rem 0;
}

.nav-link:hover {
  color: #0a0606;
}

.login-btn {
  color: #252525;
  font-weight: 500;
}

.login-btn:hover {
  color: #0a0606;
  text-decoration: underline !important;
  text-underline-offset: 4px;
}

.signup-btn {
  background-color: #2563eb;
  color: white;
  border: none;
  padding: 1rem 1.75rem;
  border-radius: 6px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.signup-btn:hover {
  background-color: #3367d6;
}

/* Mobile Toggle Button */
.nav-toggle {
  display: none;
  flex-direction: column;
  cursor: pointer;
  padding: 0.5rem;
}

.hamburger-line {
  width: 25px;
  height: 3px;
  background-color: #333;
  margin: 3px 0;
  transition: 0.3s;
  border-radius: 2px;
}

.hamburger-line.active:nth-child(1) {
  transform: rotate(-45deg) translate(-5px, 6px);
}

.hamburger-line.active:nth-child(2) {
  opacity: 0;
}

.hamburger-line.active:nth-child(3) {
  transform: rotate(45deg) translate(-5px, -6px);
}

/* Mobile Overlay */
.mobile-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 998;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.3s ease, visibility 0.3s ease;
}

.mobile-overlay.active {
  opacity: 1;
  visibility: visible;
}

/* Mobile Menu */
.mobile-menu {
  position: fixed;
  top: 0;
  right: -50%;
  width: 50%;
  height: 100%;
  background-color: white;
  z-index: 999;
  transition: right 0.3s ease;
  box-shadow: -2px 0 10px rgba(0, 0, 0, 0.1);
}

.mobile-menu.active {
  right: 0;
}

.mobile-menu-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  border-bottom: 1px solid #eee;
}

.mobile-menu-header h3 {
  color: #333;
  font-size: 1.2rem;
}

.close-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  color: #666;
  display: flex;
  align-items: center;
  justify-content: center;
}

.close-btn:hover {
  color: #333;
}

.mobile-nav-list {
  list-style: none;
  padding: 1rem 0;
}

.mobile-nav-list li {
  padding: 0;
}

.mobile-nav-list a {
  display: block;
  padding: 1rem 1.5rem;
  color: #666;
  text-decoration: none;
  transition: background-color 0.3s ease, color 0.3s ease;
}

.mobile-nav-list a:hover {
  background-color: #f8f9fa;
  color: #333;
}

.mobile-signup-btn {
  width: 100%;
  background-color: #4285f4;
  color: white;
  border: none;
  padding: 0.75rem;
  border-radius: 6px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.mobile-signup-btn:hover {
  background-color: #3367d6;
}

/* Responsive Design */
@media (max-width: 1024px) {
  .navbar {
    padding: 0px;
  }

  .navbar-scrolled {
    padding: 0;
    left: 0;
    transform: none;
    width: 100%;
  }

  .nav-logo h2{
    font-size: 20px;
  }

  .nav-container {
    padding-top: 25px;
    padding-bottom: 15px;
    padding-left: 16px;
    padding-right: 16px;
  }

  .login-btn {
    display: none;
  }

  .signup-btn {
    display: none;
  }

  .nav-menu {
    display: none;
  }

  .nav-toggle {
    display: flex;
  }

  .mobile-menu {
    width: 280px;
    right: -280px;
  }
}

@media screen and (max-width: 480px) {
  .mobile-menu {
    width: 70%;
    right: -70%;
  }
}

/* Prevent body scroll when mobile menu is open */
body.menu-open {
  overflow: hidden;
}

.router-link-active {
  color: #2563eb;
  font-weight: 600;
}

.nav-logo a {
  text-decoration: none;
  color: inherit;
}
</style>
