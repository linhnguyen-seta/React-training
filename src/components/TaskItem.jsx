import React from "react";
import styles from "./css/TaskItem.module.css";

function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={`${styles.item} ${task.completed ? styles.completed : ""}`}>
      <div className={styles.info}>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <div>
          <p className={styles.title}>{task.title}</p>
          {task.description && <small>{task.description}</small>}
        </div>
      </div>

      <button className={styles.delete} onClick={() => onDelete(task.id)}>
        🗑
      </button>
    </li>
  );
}

export default TaskItem;
