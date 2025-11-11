import React from "react";
import styles from "./css/Stats.module.css";

function Stats({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const percent = total ? ((completed / total) * 100).toFixed(1) : 0;

  return (
    <section className={styles.stats}>
      <p>Total tasks: {total}</p>
      <p>Completed: {completed}</p>
      <p>Progress: {percent}%</p>
    </section>
  );
}

export default Stats;
