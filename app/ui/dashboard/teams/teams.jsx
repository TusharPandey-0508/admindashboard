"use client";

import React from "react";
import styles from "./teams.module.css";
import Image from "next/image";

// Sample team data
const teamMembers = [
  {
    id: 1,
    name: "Alice Johnson",
    role: "Project Manager",
    email: "alice@example.com",
    img: "/team/alice.jpg",
  },
  {
    id: 2,
    name: "Bob Smith",
    role: "UI/UX Designer",
    email: "bob@example.com",
    img: "/team/bob.jpg",
  },
  {
    id: 3,
    name: "Charlie Brown",
    role: "Frontend Developer",
    email: "charlie@example.com",
    img: "/team/charlie.jpg",
  },
  {
    id: 4,
    name: "Diana Prince",
    role: "Backend Developer",
    email: "diana@example.com",
    img: "/team/diana.jpg",
  },
];

const TeamsPage = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Our Team</h1>

      <div className={styles.cards}>
        {teamMembers.map((member) => (
          <div className={styles.card} key={member.id}>
            <Image
              src={"/dev_image.webp"}
              alt={member.name}
              width={80}
              height={80}
              className={styles.avatar}
            />
            <h3 className={styles.name}>{member.name}</h3>
            <p className={styles.role}>{member.role}</p>
            <p className={styles.email}>{member.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeamsPage;
