import React from "react";

function TodoItem({ task, onDelete }) {
  return (
    <li style={{ margin: "10px 0" }}>
      {task} <button onClick={onDelete}>❌</button>
    </li>
  );
}

export default TodoItem;
