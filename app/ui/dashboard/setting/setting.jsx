"use client";

import React, { useState } from "react";
import styles from "./settings.module.css";

const SettingsPage = () => {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Updated settings:", form);
    alert("Settings updated successfully!");
    // Here you can add API call to update user settings
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Settings</h1>
      <form className={styles.form} onSubmit={handleSubmit}>
        <label className={styles.label}>
          Username
          <input
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            className={styles.input}
            placeholder="Enter your username"
          />
        </label>

        <label className={styles.label}>
          Email
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className={styles.input}
            placeholder="Enter your email"
          />
        </label>

        <label className={styles.label}>
          Password
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            className={styles.input}
            placeholder="Enter new password"
          />
        </label>

        <button type="submit" className={styles.submitBtn}>
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default SettingsPage;
