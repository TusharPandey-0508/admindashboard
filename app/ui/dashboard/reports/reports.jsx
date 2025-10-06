"use client";

import React from "react";
import styles from "./reports.module.css";

// Sample data
const reportSummary = [
  { title: "Total Sales", value: "$12,450" },
  { title: "Active Users", value: "1,230" },
  { title: "Total Products", value: "320" },
];

const reportDetails = [
  { id: 1, name: "Product A", sold: 120, revenue: "$1,200" },
  { id: 2, name: "Product B", sold: 80, revenue: "$800" },
  { id: 3, name: "Product C", sold: 150, revenue: "$1,500" },
];

const ReportsPage = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Reports</h1>

      {/* Summary Cards */}
      <div className={styles.cards}>
        {reportSummary.map((item, index) => (
          <div className={styles.card} key={index}>
            <h3 className={styles.cardTitle}>{item.title}</h3>
            <p className={styles.cardValue}>{item.value}</p>
          </div>
        ))}
      </div>

      {/* Detailed Table */}
      <div className={styles.tableContainer}>
        <h2 className={styles.tableTitle}>Product Details</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Product Name</th>
              <th>Sold</th>
              <th>Revenue</th>
            </tr>
          </thead>
          <tbody>
            {reportDetails.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.sold}</td>
                <td>{item.revenue}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReportsPage;
