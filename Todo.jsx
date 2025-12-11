import React, { useState } from "react";

export default function Todo() {
  const [text, setText] = useState("");
  const [state, setState] = useState([]);

  function addText(e) {
    setText(e.target.value);
  }

  function deletBtn(id) {
    const del = state.filter((el, i) => i !== id);
    setState(del);
  }

  function editBtn(id) {
    const updated = state.map((el, i) => {
      if (i === id) {
        return prompt("Enter updated name", el);
      }
      return el;
    });
    setState(updated);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) return;
    setState([...state, text]);
    setText("");
  }

  return (
    <div>
      {/* ---------- UNIQUE UI CSS ---------- */}
      <style>{`
        body {
          margin: 0;
          padding: 0;
          background: linear-gradient(135deg, #f0eceeff, #faf6f9ff);
          font-family: 'Poppins', sans-serif;
        }

        .todo-box {
          width: 420px;
          margin: 50px auto;
          padding: 30px;
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(14px);
          border-radius: 20px;
          box-shadow: 0px 4px 18px rgba(0,0,0,0.2);
          text-align: center;
          color: black;
        }

        h1 {
          margin-bottom: 20px;
          font-size: 32px;
          font-weight: 700;
        }

        form {
          display: flex;
          gap: 10px;
          justify-content: center;
        }

        input[type="text"] {
          width: 65%;
          padding: 12px;
          border-radius: 12px;
          border: none;
          outline: none;
          font-size: 15px;
        }

        input[type="submit"] {
          padding: 12px 20px;
          border: none;
          border-radius: 12px;
          background: #6a11cb;
          color: white;
          font-weight: bold;
          cursor: pointer;
          transition: 0.3s;
        }

        input[type="submit"]:hover {
          background: #4a0b98;
        }

        .todo-item {
          background: rgba(255,255,255,0.25);
          margin: 15px 0;
          padding: 15px;
          border-radius: 15px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-shadow: 0 3px 10px rgba(0,0,0,0.15);
        }

        .buttons button {
          margin-left: 8px;
          padding: 7px 14px;
          border-radius: 10px;
          border: none;
          cursor: pointer;
          font-weight: 600;
          transition: 0.3s;
        }

        .btn-delete {
          background: #ff4c4c;
          color: white;
        }

        .btn-delete:hover {
          background: #d93636;
        }

        .btn-edit {
          background: #ffca28;
        }

        .btn-edit:hover {
          background: #e0b021;
        }
      `}</style>

      {/* ---------- UI ---------- */}
      <div className="todo-box">
        <h1>Todo App</h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter the name"
            value={text}
            onChange={addText}
          />
          <input type="submit" value="Add" />
        </form>

        {state.map((el, i) => (
          <div className="todo-item" key={i}>
            <h3>{el}</h3>

            <div className="buttons">
              <button className="btn-edit" onClick={() => editBtn(i)}>
                Edit
              </button>
              <button className="btn-delete" onClick={() => deletBtn(i)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
