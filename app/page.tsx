"use client";
import { useState } from "react";
import styles from "./page.module.css";

export default function Home() {
  const [idx, setIdx] = useState(0);
  // temporary white placeholders for slides
  const slides = [null, null, null];

  function prev() { setIdx((i) => (i - 1 + slides.length) % slides.length); }
  function next() { setIdx((i) => (i + 1) % slides.length); }

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.videoPlaceholder}>
          <video
            className={styles.video}
            src="/hero.mp4"
            autoPlay
            muted
            loop
            playsInline
            aria-label="Background video"
          />
        </div>
      </section>
  <div className={styles.rectangleBottom}>
    <h2 className={styles.rectangleBottomHeading}>Who are we?</h2>
    <p className={styles.rectangleBottomParagraph}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse mollis velit eget mauris luctus efficitur. Praesent interdum enim lectus, ut blandit metus egestas eu. Morbi in nisl ut metus iaculis blandit. Nunc turpis nibh, pharetra a accumsan eu, ultricies id ante. Quisque bibendum lectus nec enim tincidunt tempor. Sed nec ultrices lorem. Nunc pretium ante sed sapien feugiat blandit. Duis quis orci eget nisi congue porta eu at enim. Pellentesque urna dui, ultricies nec urna vel, pharetra iaculis felis.

Cras laoreet venenatis condimentum. Donec lobortis lectus purus, quis eleifend quam aliquet eu. Mauris sit amet dolor non tellus placerat blandit. Duis ultricies elit a diam congue, eu mollis sapien bibendum. Sed mollis viverra ex id efficitur. Suspendisse euismod dolor urna, nec dictum odio convallis vitae. Maecenas eget sodales diam. Donec libero ante, varius quis tristique id, tempus a est. Sed aliquam cursus tincidunt.</p>
  </div>
  <div className={styles.rectangle}>
  <h2 className={styles.rectangleHeading}>Experiences</h2>
    <div className={styles.rectangleTop}>
      <div className={styles.slider}>
        <button className={styles.prev} onClick={prev} aria-label="Previous">‹</button>
        <div className={styles.slideArea}>
          {slides.map((src, i) => (
            <div key={i} className={`${styles.slide} ${i === idx ? styles.active : ''} ${!src ? styles.empty : ''}`}>
              {src ? <img src={src} alt={`slide-${i}`} /> : <div aria-hidden className={styles.whiteFill} />}
            </div>
          ))}
        </div>
        <button className={styles.next} onClick={next} aria-label="Next">›</button>
      </div>
    </div>
  </div>
  <div className={styles.rectangleEnd}>
        <div className={styles.imagePlaceholderContainerEnd}>
          <div className={styles.imagePlaceholderEnd}>
            <img src="/OIP.webp" alt="Gaudiya Vaishnavism" />
            <p className={styles.imageTextEnd}>Gaudiya Vaishnavism</p>
            <p className={styles.imageDescriptionEnd}>Rooted in ancient yoga wisdom, we follow a living tradition that honours bhakti, service, and the loving teachings of Lord Krishna.</p>
          </div>
          <div className={styles.imagePlaceholderEnd}>
            <img src="/OIP.webp" alt="Meditation with mantra" />
            <p className={styles.imageTextEnd}>Meditation with mantra</p>
            <p className={styles.imageDescriptionEnd}>Chanting the holy names calms the mind, opens the heart, and brings us closer to the Supreme Person – one mantra at a time.</p>
          </div>
          <div className={styles.imagePlaceholderEnd}>
            <img src="/OIP.webp" alt="Vegetarianism" />
            <p className={styles.imageTextEnd}>Vegetarianism</p>
            <p className={styles.imageDescriptionEnd}>Compassion on the plate. Eating without causing harm is an expression of kindness and respect: for animals, for nature, and for our own wellbeing.</p>
          </div>
        </div>
      </div>
      <footer className={styles.footer}>
        © 2025 Sankirtan. All rights reserved.
        <div className={styles.socialMedia}>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
            <svg className={styles.socialMediaIcon} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <path d="M22.675 0h-21.35C.592 0 0 .593 0 1.326v21.348C0 23.407.592 24 1.325 24h11.495v-9.294H9.691v-3.622h3.129V8.413c0-3.1 1.894-4.788 4.659-4.788 1.325 0 2.463.099 2.794.143v3.24h-1.918c-1.504 0-1.796.715-1.796 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.733 0 1.325-.593 1.325-1.326V1.326C24 .593 23.407 0 22.675 0z" />
            </svg>
          </a>
          <a href="https://telegram.org" target="_blank" rel="noopener noreferrer">
            <svg className={styles.socialMediaIcon} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.64 8.64l-1.92 9.12c-.15.66-.54.81-1.08.51l-3-2.22-1.44 1.38c-.15.15-.27.27-.57.27l.21-2.97 5.4-4.86c.24-.21-.06-.33-.36-.12l-6.66 4.2-2.88-.9c-.63-.21-.63-.63.12-.93l11.16-4.29c.51-.18.96.12.81.9z" />
            </svg>
          </a>
          <a href="tel:+123456789" target="_blank" rel="noopener noreferrer">
            <svg className={styles.socialMediaIcon} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1.003 1.003 0 011.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1v3.25a1 1 0 01-1 1C10.29 21 3 13.71 3 4.75a1 1 0 011-1H7.25a1 1 0 011 1c0 1.24.2 2.45.57 3.57a1 1 0 01-.24 1.02l-2.2 2.2z" />
            </svg>
          </a>
        </div>
      </footer>
    </div>
  );
}
