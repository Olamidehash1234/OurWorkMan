<template>
  <div class="container">
    <footer class="footer-container">
      <div class="footer-main">
        <div class="footer-top">
          <div class="footer-content">
            <div class="footer-logo">
              <div class="logo-icon">
                <img src="../assets/icons/Footer/chat.svg" />
              </div>
            </div>
            <h2 class="footer-title">Keep up with the latest at OurWorkman</h2>
            <p class="footer-description">
              Stay informed with the latest updates, news, and happenings at
              OurWorkMan. Subscribe today.
            </p>
          </div>
          <div class="newsletter-section">
            <p class="newsletter-title">Subscribe to our newsletter</p>
            <form class="newsletter-form" @submit.prevent="subscribe">
              <input
                type="email"
                class="email-input"
                placeholder="Enter your email"
                v-model="email"
                required
              />
              <button type="submit" class="submit-btn">
                <img src="../assets/icons/Footer/telegram.svg" />
              </button>
            </form>
          </div>
        </div>
      </div>

      <div class="footer-divider"></div>

      <div class="footer-bottom">
        <div class="footer-links">
          <div class="footer-brand">
            <h3 class="brand-name">OurWorkMan</h3>
            <p class="brand-tagline">Reliable hands for everyday needs</p>
          </div>
          <div class="footer-columns">
            <div class="footer-column">
              <h4 class="column-title">Quick Links</h4>
              <ul class="column-links">
                <li><a href="#">Services</a></li>
                <li><a href="#">About</a></li>
                <li><a href="#">Career</a></li>
              </ul>
            </div>
            <div class="footer-column">
              <h4 class="column-title">Support</h4>
              <ul class="column-links">
                <li><a href="#">Faqs</a></li>
                <li><a href="#">Helpline</a></li>
                <li><a href="#">Contact</a></li>
              </ul>
            </div>
            <div class="footer-column">
              <h4 class="column-title">Legal</h4>
              <ul class="column-links">
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms and Conditions</a></li>
                <li><a href="#">Cookies Policy</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
    <div class="footer-bottom-row">
      <div class="copyright">
        © 2025 <a href="#">OurWorkman</a> Ltd. All rights reserved.
      </div>
      <div class="social-links">
        <a href="#" class="social-link"
          ><img src="../assets/icons/Footer/facebook.svg"
        /></a>
        <a href="#" class="social-link"
          ><img src="../assets/icons/Footer/youtube.svg"
        /></a>
        <a href="#" class="social-link"
          ><img src="../assets/icons/Footer/linkedin.svg"
        /></a>
        <a href="#" class="social-link"
          ><img src="../assets/icons/Footer/instagram.svg"
        /></a>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from "vue";

export default {
  name: "FooterSection",
  setup() {
    const email = ref("");

    const subscribe = () => {
      if (email.value) {
        alert(`Subscribed with email: ${email.value}`);
        email.value = "";
      }
    };

    return {
      email,
      subscribe,
    };
  },
};
</script>

<style scoped>

.container{
  max-width: 1800px;
  margin: 0 auto;
}


.footer-container {
  background: #1c274c;
  border-radius: 30px;
  margin-top: 120px;
  margin-left: 70px;
  margin-right: 80px;
  color: white;
  overflow: hidden;
}

.footer-main {
  padding: 60px 70px 70px;
}

.footer-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 60px;
}

.footer-content {
  flex: 1;
  max-width: 406px;
}

.footer-logo {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 10px;
}

.logo-icon {
  width: 75px;
  height: 75px;
  background: #2563eb;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: bold;
  color: white;
}

.footer-title {
  font-size: 28px;
  font-weight: 600;
  line-height: 38px;
  margin: 0;
  margin-bottom: 15px;
}

.footer-description {
  font-size: 16px;
  line-height: 28px;
  color: #cbd5e1;
  margin: 0;
}

.newsletter-section {
  flex-shrink: 0;
  align-content: center;
  margin-top: 25px;
}

.newsletter-title {
  font-size: 16px;
  font-weight: 500;
  margin-bottom: 20px;
  color: #fff;
}

.newsletter-form {
  display: flex;
  gap: 0;
}

.email-input {
  flex: 1;
  padding: 14px 20px;
  border: none;
  border-radius: 25px 0 0 25px;
  font-size: 16px;
  outline: none;
  background: white;
  color: #333;
  min-width: 350px;
  max-width: 500px;
}

.email-input::placeholder {
  color: #999;
}

.submit-btn {
  padding: 14px 20px;
  background: #2563eb;
  border: none;
  border-radius: 0 25px 25px 0;
  color: white;
  cursor: pointer;
  font-size: 18px;
  transition: background 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.submit-btn:hover {
  background: #1d4ed8;
}

.footer-divider {
  height: 0.5px;
  background: #cbd5e1;
  margin: 0 70px;
}

.footer-bottom {
  padding: 70px 70px 0px 70px;
}

.footer-links {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 60px;
  gap: 80px;
}

.footer-brand {
  flex-shrink: 0;
}

.brand-name {
  font-size: 30px;
  font-weight: 700;
  margin-bottom: 10px;
  color: white;
}

.brand-tagline {
  font-size: 16px;
  color: #cbd5e1;
  margin: 0;
}

.footer-columns {
  display: flex;
  gap: 100px;
  justify-content: space-between;
}

.column-title {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 20px;
  color: white;
}

.column-links {
  list-style: none;
}

.column-links li {
  margin-bottom: 20px;
}

.column-links a {
  color: #cbd5e1;
  text-decoration: none;
  font-size: 16px;
  line-height: 28px;
  transition: color 0.3s ease;
}

.column-links a:hover {
  color: white;
}

.footer-bottom-row {
  display: flex;
  padding-left: 70px;
  padding-right: 80px;
  justify-content: space-between;
  align-items: center;
  padding-top: 20px;
  margin-bottom: 20px;
}

.copyright {
  color: #666;
  font-size: 16px;
  font-weight: 500;
}

.copyright a {
  color: #2563eb;
  text-decoration: none;
}

.social-links {
  display: flex;
  gap: 15px;
}

.social-link {
  width: 48px;
  height: 48px;
  background: #2563eb;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  text-decoration: none;
  font-size: 16px;
  transition: background 0.3s ease, transform 0.2s ease;
}

.social-link:hover {
  background: #1d4ed8;
  transform: translateY(-2px);
}

/* Responsive Design */
@media (max-width: 1024px) {
  .footer-container {
    margin-top: 60px;
    margin-left: 16px;
    margin-right: 16px;
    border-radius: 20px;
  }
  .footer-main {
    padding: 50px 40px 40px;
  }

  .footer-divider {
    margin: 0 40px;
  }

  .footer-bottom {
    padding: 40px 40px;
  }

  .footer-top {
    gap: 40px;
  }

  .footer-columns {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 40px;
  }

  .email-input {
    min-width: 240px;
  }

  .footer-bottom-row {
    padding-left: 16px;
    padding-right: 16px;
  }

  .social-links {
    gap: 70px;
  }
}

@media (max-width: 768px) {
  .footer-container {
    border-radius: 20px;
  }

  .footer-main {
    padding: 40px 30px 30px;
  }

  .footer-divider {
    margin: 0 30px;
  }

  .footer-bottom {
    padding: 30px 30px;
  }

  .footer-top {
    flex-direction: column;
    gap: 40px;
    margin-bottom: 30px;
  }

  .column-links a {
    font-size: 16px;
  }

  .footer-content {
    max-width: 100%;
  }

  .newsletter-section {
    width: 100%;
  }

  .footer-links {
    flex-direction: column;
    gap: 40px;
    margin-bottom: 40px;
  }

  .footer-columns {
    gap: 37px;
  }

  .footer-bottom-row {
    flex-direction: column;
    gap: 20px;
    align-items: flex-start;
  }

  .footer-title {
    font-size: 24px;
  }
}

@media (max-width: 640px) {
  .footer-main {
    padding: 30px 25px 25px;
    border-radius: 27px;
  }

  .footer-logo {
    margin-bottom: 20px;
  }

  .footer-divider {
    margin: 0 25px;
  }

  .footer-bottom {
    padding: 25px 25px;
  }

  .footer-columns {
    grid-template-columns: 1fr 1fr 1fr;
    gap: 30px;
  }

  .newsletter-form {
    flex-direction: row;
    gap: 0px;
    width: 100%;
  }

  .email-input {
    border-radius: 25px 0 0 25px;
  }

  .submit-btn {
    border-radius: 0 25px 25px 0;
    padding: 12px 20px;
  }

  .submit-btn img {
    width: 24px;
    height: 24px;
  }

  .footer-title {
    font-size: 24px;
    line-height: 30px;
    margin-bottom: 18px;
  }

  .footer-description {
    font-size: 14px;
    line-height: 28px;
  }

  .logo-icon {
    width: 60px;
    height: 60px;
    font-size: 20px;
  }
}

@media (max-width: 480px) {
  .footer-main {
    padding: 25px 20px 10px;
  }

  .footer-divider {
    margin: 0 20px;
  }

  .footer-columns {
    grid-template-columns: 1fr 1fr;
    gap: 30px;
  }

  .footer-bottom {
    padding: 50px 20px;
    padding-bottom: 2px;
  }

  .footer-top {
    gap: 10px;
    margin-bottom: 40px;
  }

  .footer-links {
    margin-bottom: 0px;
  }

  .footer-title {
    font-size: 24px;
  }

  .brand-name {
    font-size: 20px;
  }

  .column-title {
    font-size: 14px;
  }

  .social-links {
    gap: 19.2px;
    margin: 0 auto;
    margin-bottom: 10px;
  }

  .social-link {
    width: 38.4px;
    height: 38.4px;
    font-size: 14px;
  }

  .social-link img {
    width: 24px;
    height: 24px;
  }
}
</style>
