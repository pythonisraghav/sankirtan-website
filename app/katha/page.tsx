"use client";
import styles from "../katha.module.css";
import Navbar from "../navbar";

export default function Katha() {
  return (
    <div className={styles.page}>
      <Navbar />
      
      <header className={styles.header}>
        <h1 className={styles.title}>What is Katha?</h1>
        <p className={styles.subtitle}>Explore the ancient tradition of spiritual storytelling and discourses</p>
      </header>
      
      <section className={styles.introSection}>
        <h2 className={styles.quote}>"श्रीमद्भागवत कथा परमो धर्मः"</h2>
        <p className={styles.introText}>
          "The narration of the Srimad Bhagavatam is the supreme religious practice." 
          <br /><br />
          Katha is an ancient tradition of spiritual discourse where sacred texts and stories are recited, explained, and discussed by learned speakers. These sessions illuminate the profound wisdom of Vedic texts and help devotees apply these timeless teachings to modern life.
          <br /><br />
          At Sankirtan, we preserve this sacred tradition through regular Katha sessions that help seekers deepen their understanding of spiritual philosophy and develop devotion.
        </p>
      </section>
      
      <section className={styles.benefitsSection}>
        <div className={styles.benefitCard}>
          <h3 className={styles.benefitTitle}>Spiritual Knowledge</h3>
          <p className={styles.benefitDescription}>Gain profound insights into Vedic scriptures and understand the deeper philosophical aspects of spirituality.</p>
        </div>
        
        <div className={styles.benefitCard}>
          <h3 className={styles.benefitTitle}>Personal Transformation</h3>
          <p className={styles.benefitDescription}>Apply ancient wisdom to overcome modern challenges and transform your consciousness through regular listening.</p>
        </div>
        
        <div className={styles.benefitCard}>
          <h3 className={styles.benefitTitle}>Community Connection</h3>
          <p className={styles.benefitDescription}>Join a vibrant community of spiritual seekers and build meaningful relationships centered around shared values.</p>
        </div>
      </section>
      
      <section className={styles.typesSection}>
        <h2 className={styles.typesTitle}>Types of Kathas</h2>
        <div className={styles.scheduleInfo}>
          <div className={styles.scheduleColumn}>
            <h3 className={styles.scheduleHeading}>Bhagavat Katha</h3>
            <p className={styles.scheduleText}>
              These sessions focus on the Srimad Bhagavatam, one of the most revered Puranas that contains the pastimes of Lord Krishna and other divine incarnations. Bhagavat Katha helps devotees develop pure devotion through hearing transcendental narrations.
            </p>
          </div>
          
          <div className={styles.scheduleColumn}>
            <h3 className={styles.scheduleHeading}>Gita Katha</h3>
            <p className={styles.scheduleText}>
              Discourses on the Bhagavad Gita, where the profound dialogue between Krishna and Arjuna is explained in detail. These sessions provide practical guidance for living a balanced spiritual life in the modern world.
            </p>
          </div>
          
          <div className={styles.scheduleColumn}>
            <h3 className={styles.scheduleHeading}>Ramayana Katha</h3>
            <p className={styles.scheduleText}>
              Narrations of Lord Rama's life and teachings from the epic Ramayana, highlighting the ideals of dharma (righteousness), devotion, and ideal relationships.
            </p>
          </div>
        </div>
      </section>
      
      <section className={styles.scheduleSection}>
        <h2 className={styles.scheduleTitle}>Upcoming Kathas</h2>
        
        <div className={styles.scheduleInfo}>
          <div className={styles.scheduleColumn}>
            <h3 className={styles.scheduleHeading}>Schedule:</h3>
            <p className={styles.scheduleText}>
              We hold regular Katha sessions every Tuesday and Thursday evening from 6:30 PM to 8:00 PM.
              <br /><br />
              Special extended sessions are organized during festivals and important occasions. Subscribe to our newsletter for updates on upcoming Kathas.
            </p>
          </div>
          
          <div className={styles.scheduleColumn}>
            <h3 className={styles.scheduleHeading}>How to Participate:</h3>
            <p className={styles.scheduleText}>
              Everyone is welcome to attend our Katha sessions. No prior knowledge or experience is required.
              <br /><br />
              We encourage participants to bring a notebook for taking notes and questions to ask during the discussion period that follows each session.
            </p>
          </div>
        </div>
        
        <a href="#" className={styles.joinButton}>Join Our Next Katha Session</a>
      </section>
    </div>
  );
}
