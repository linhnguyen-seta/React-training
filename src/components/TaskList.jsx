import React from "react";
import TaskItem from "./TaskItem";
import styles from "./css/TaskList.module.css";

function TaskList({ tasks, onToggle, onDelete }) {
  if (tasks.length === 0) return <p className={styles.empty}>No tasks found.</p>;

  return (
    <ul className={styles.list}>
      {tasks.map((t) => (
        <TaskItem
          key={t.id}
          task={t}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default TaskList;
