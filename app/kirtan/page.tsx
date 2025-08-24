"use client";
import styles from "../kirtan.module.css";
import Navbar from "../navbar";

export default function Yagya() {
  return (
    <div className={styles.page}>
      <Navbar />
      
      <header className={styles.header}>
        <h1 className={styles.title}>What is Yagya?</h1>
        <p className={styles.subtitle}>Experience the profound spiritual practice of sacred fire ceremonies</p>
      </header>
      
      <section className={styles.quoteSection}>
        <h2 className={styles.quote}>"यज्ञार्थात् कर्मणोऽन्यत्र लोकोऽयं कर्मबन्धनः"</h2>
        <p className={styles.quoteDescription}>
          "Work done as a sacrifice for Vishnu has to be performed, otherwise work causes bondage in this material world. Therefore, perform your prescribed duties for His satisfaction." - Bhagavad Gita 3.9
          <br /><br />
          At Sankirtan, we are dedicated to preserving and sharing the ancient Vedic practice of Yagya. These sacred fire ceremonies have been performed for thousands of years to purify the environment, bring harmony to society, and establish a connection with the divine.
        </p>
      </section>
      
      <section className={styles.featuresSection}>
        <div className={styles.featureCard}>
          <h3 className={styles.featureTitle}>Environmental Purification</h3>
          <p className={styles.featureDescription}>Yagyas help purify the atmosphere and environment, counteracting the effects of pollution and bringing balance to nature.</p>
        </div>
        
        <div className={styles.featureCard}>
          <h3 className={styles.featureTitle}>Spiritual Growth</h3>
          <p className={styles.featureDescription}>Participating in sacred fire ceremonies elevates consciousness and creates a profound connection with cosmic energies.</p>
        </div>
        
        <div className={styles.featureCard}>
          <h3 className={styles.featureTitle}>Material Prosperity</h3>
          <p className={styles.featureDescription}>Learn how properly performed Yagyas can remove obstacles to prosperity and create auspicious conditions in all areas of life.</p>
        </div>
      </section>
      
      <section className={styles.testimonialsSection}>
        <h2 className={styles.testimonialSectionTitle}>Yagya Testimonials</h2>
        {/* Testimonial content would go here - placeholder for now */}
      </section>
      
      <section className={styles.upcomingSection}>
        <h2 className={styles.upcomingTitle}>Upcoming Yagyas</h2>
        
        <div className={styles.scheduleInfo}>
          <div className={styles.scheduleColumn}>
            <h3 className={styles.scheduleHeading}>Types of Yagyas:</h3>
            <p className={styles.scheduleText}>
              We perform various types of Yagyas including Havan, Agnihotra, and special seasonal ceremonies for health, prosperity, and spiritual growth.
              <br /><br />
              Each Yagya is performed according to authentic Vedic traditions with proper mantras, offerings, and ritual procedures.
            </p>
          </div>
          
          <div className={styles.scheduleColumn}>
            <h3 className={styles.scheduleHeading}>How to Participate:</h3>
            <p className={styles.scheduleText}>
              Everyone is welcome to attend our regular Yagya ceremonies. Those who wish can sponsor special Yagyas for specific purposes or occasions.
              <br /><br />
              Participants learn about the significance of each element of the ceremony and how to properly offer oblations into the sacred fire.
            </p>
          </div>
        </div>
        
        <a href="#" className={styles.hostButton}>Sponsor a Yagya</a>
      </section>
    </div>
  );
}
