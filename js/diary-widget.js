/* ==========================================================================
   INTERACTIVE DAILY DIARY READER ENGINE
   Showcasing Sweatha's Daily Diary Writing Hobby & Philosophical Reflections
   ========================================================================== */

(function () {
  'use strict';

  const diaryEntries = [
    {
      date: "August 10, 2026",
      title: "Building Dreams with Code & Creativity ✨",
      quote: "Every line of code is a thought captured in logic, and every design is a feeling expressed in colors.",
      content: "Today at MPNMJ Engineering College, I reflected on my journey from basic programming to building full JavaScript web applications. Combining digital marketing analytics with clean front-end UI creates pure magic! Keeping a daily diary helps keep my thoughts grounded and focused."
    },
    {
      date: "May 15, 2025",
      title: "Mastering JavaScript ES6+ & Dynamic Web Apps ⚡",
      quote: "Code is like chess—anticipate every move, handle edge cases, and play with precision.",
      content: "Finished my deep dive into JavaScript async programming, DOM dynamics, and state management! Creating responsive layouts and interactive web games feels so rewarding. Can't wait to craft more modern websites."
    },
    {
      date: "December 20, 2024",
      title: "Digital Marketing Mastery & Strategy 📜",
      quote: "Creativity without strategy is just art; strategy with creativity is digital marketing.",
      content: "Completed my Digital Marketing certification! Understanding SEO algorithms, social media strategy, and audience engagement complements my web development path perfectly. A great website needs both beauty and visibility."
    },
    {
      date: "October 08, 2024",
      title: "1st Prize Trophy in Town Chess Championship! 🏆",
      quote: "In chess as in life, victory belongs to those who observe carefully, plan ahead, and strike with confidence.",
      content: "What an incredible day! Won 1st place in our hometown chess tournament after 5 intense rounds. The queen's gambit variation played out seamlessly. Chess teaches me discipline, patience, and analytical thinking every single day."
    }
  ];

  let currentIndex = 0;

  const dateEl = document.getElementById('diary-date-text');
  const titleEl = document.getElementById('diary-title-text');
  const quoteEl = document.getElementById('diary-quote-text');
  const bodyEl = document.getElementById('diary-body-text');

  const prevBtn = document.getElementById('diary-prev-btn');
  const nextBtn = document.getElementById('diary-next-btn');
  const pageIndicator = document.getElementById('diary-page-num');

  if (!dateEl) return;

  function renderEntry(index) {
    const entry = diaryEntries[index];

    // Fade out effect
    const bookContainer = document.querySelector('.diary-book');
    if (bookContainer) {
      bookContainer.style.opacity = '0.4';
      bookContainer.style.transform = 'scale(0.98)';
    }

    setTimeout(() => {
      dateEl.textContent = entry.date;
      titleEl.textContent = entry.title;
      quoteEl.textContent = `"${entry.quote}"`;
      bodyEl.textContent = entry.content;
      pageIndicator.textContent = `Entry ${index + 1} of ${diaryEntries.length}`;

      if (bookContainer) {
        bookContainer.style.opacity = '1';
        bookContainer.style.transform = 'scale(1)';
      }
    }, 200);
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + diaryEntries.length) % diaryEntries.length;
      renderEntry(currentIndex);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % diaryEntries.length;
      renderEntry(currentIndex);
    });
  }

  renderEntry(0);
})();
