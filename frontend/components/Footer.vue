<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">

        <div class="footer-section brand-col">
          <div class="footer-logo">
            <div class="logo-icon">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <path d="M4 4h24v24H4z" fill="url(#footerGradient)" stroke="none" />
                <path d="M16 8v16M8 16h16" stroke="white" stroke-width="4" stroke-linecap="square"/>
                <defs>
                  <linearGradient id="footerGradient" x1="0" y1="0" x2="32" y2="32">
                    <stop offset="0%" stop-color="#4F46E5"/>
                    <stop offset="100%" stop-color="#EC4899"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <span class="logo-text">Faisal Kimz</span>
          </div>
          <p class="footer-description">
            Premium e-commerce platform bringing you the best products with exceptional shopping experience.
          </p>
        </div>


        <div class="footer-section">
          <h4 class="footer-title">Explore</h4>
          <ul class="footer-links">
            <li><NuxtLink to="/">Home</NuxtLink></li>
            <li><NuxtLink to="/products">Collection</NuxtLink></li>
            <li><NuxtLink to="/stores">Locations</NuxtLink></li>
          </ul>
        </div>


        <div class="footer-section">
          <h4 class="footer-title">Support</h4>
          <ul class="footer-links">
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">Shipping Policy</a></li>
            <li><a href="#">Returns & Exchanges</a></li>
            <li><a href="#">FAQs</a></li>
          </ul>
        </div>


        <div class="footer-section">
          <h4 class="footer-title">Contact</h4>
          <ul class="footer-contact">
            <li>📧 support@faisalkimz.com</li>
            <li>📞 +1 (555) 123-4567</li>
            <li>📍 123 Main St, New York, NY</li>
          </ul>
        </div>
      </div>


      <div class="newsletter-strip">
        <div class="newsletter-content">
          <div>
             <h3>Join the Inner Circle</h3>
             <p>Get early access to new drops and exclusive events.</p>
          </div>
          <form class="newsletter-form" @submit.prevent>
            <input type="email" placeholder="Your email address" class="newsletter-input" />
            <button class="btn btn-primary">Subscribe</button>
          </form>
        </div>
      </div>


      <div class="footer-bottom">
        <p>&copy; {{ currentYear }} Faisal Kimz. All rights reserved.</p>
        <div class="footer-social">
          <a href="#" class="social-link" aria-label="Twitter">

             <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
               <path d="M24 4.557a9.83 9.83 0 01-2.828.775 4.932 4.932 0 002.165-2.724 9.864 9.864 0 01-3.127 1.195 4.916 4.916 0 00-3.594-1.555c-3.179 0-5.515 2.966-4.797 6.045A13.978 13.978 0 011.671 3.149a4.916 4.916 0 001.523 6.574 4.903 4.903 0 01-2.229-.616c-.054 2.281 1.581 4.415 3.949 4.89a4.935 4.935 0 01-2.224.084 4.928 4.928 0 004.604 3.417A9.867 9.867 0 010 21.543a13.94 13.94 0 007.548 2.212c9.142 0 14.307-7.721 13.995-14.646A10.025 10.025 0 0024 4.557z"/>
             </svg>
          </a>
          <a href="#" class="social-link" aria-label="Instagram">

             <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
             </svg>
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
const currentYear = computed(() => new Date().getFullYear())
</script>

<style scoped>
.footer {
  background: #0F172A;
  color: white;
  padding: 80px 0 40px;
  margin-top: 80px;
}

.footer-content {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 40px;
  margin-bottom: 60px;
}

.brand-col { max-width: 300px; }

.footer-logo {
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 16px;
}

.logo-text { color: white; }

.footer-description {
  color: #94A3B8;
  line-height: 1.6;
  font-size: 0.95rem;
}

.footer-title {
  font-size: 1.1rem;
  font-weight: 700;
  margin-bottom: 20px;
  color: white;
}

.footer-links, .footer-contact {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.footer-links a {
  color: #94A3B8;
  transition: color 0.2s;
}

.footer-links a:hover { color: white; }

.footer-contact li { color: #94A3B8; display: flex; align-items: center; gap: 8px; }


.newsletter-strip {
  background: rgba(255,255,255,0.05);
  border-radius: 20px;
  padding: 40px;
  margin-bottom: 40px;
  border: 1px solid rgba(255,255,255,0.1);
}

.newsletter-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.newsletter-content h3 { font-size: 1.5rem; margin-bottom: 4px; color: white; }
.newsletter-content p { color: #94A3B8; }

.newsletter-form {
  display: flex;
  gap: 12px;
}

.newsletter-input {
  padding: 12px 20px;
  border-radius: 99px;
  border: 1px solid rgba(255,255,255,0.2);
  background: transparent;
  color: white;
  min-width: 300px;
}

.newsletter-input::placeholder { color: #64748B; }
.newsletter-input:focus { outline: none; border-color: #4F46E5; }

.footer-bottom {
  border-top: 1px solid rgba(255,255,255,0.1);
  padding-top: 32px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #64748B;
  font-size: 0.9rem;
}

.footer-social { display: flex; gap: 16px; }
.social-link { width: 36px; height: 36px; display: flex; align-items: center; justify-content: center; background: rgba(255,255,255,0.1); border-radius: 50%; color: white; transition: all 0.2s; }
.social-link:hover { background: #4F46E5; transform: translateY(-3px); }

@media (max-width: 1024px) {
  .footer-content { grid-template-columns: 1fr 1fr; }
  .newsletter-content { flex-direction: column; text-align: center; gap: 20px; }
  .newsletter-form { width: 100%; flex-direction: column; }
  .newsletter-input { width: 100%; }
}

@media (max-width: 640px) {
  .footer-content { grid-template-columns: 1fr; }
  .footer-bottom { flex-direction: column; gap: 20px; }
}
</style>
