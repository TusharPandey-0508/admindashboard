"use client";

import React from "react";
import styles from "./help.module.css";

const helpData = [
  {
    question: "How do I reset my password?",
    answer: "Go to the Settings page and update your password in the 'Password' section."
  },
  {
    question: "How can I contact support?",
    answer: "You can reach out to support via email at support@example.com."
  },
  {
    question: "How do I manage users?",
    answer: "Navigate to the Users section from the sidebar to view, edit, or delete users."
  },
  {
    question: "Where can I view reports?",
    answer: "Click on the Reports menu in the sidebar to access sales, user, and product reports."
  }
];

const HelpPage = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Help & FAQs</h1>
      <div className={styles.faqs}>
        {helpData.map((item, index) => (
          <div className={styles.faq} key={index}>
            <h3 className={styles.question}>{item.question}</h3>
            <p className={styles.answer}>{item.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HelpPage;
