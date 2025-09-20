import { useEffect, useState } from "react";
import CustomBtn from "./components/CustomBtn";
import CustomInput from "./components/CustomInput";

function App() {
  const [task, setTask] = useState("");
  const [description, setDescription] = useState("");
  const [todos, setTodos] = useState([]);
  const [checkbox, setCheckbox] = useState();

  useEffect(() => {
    fetchTodo();
  }, []);

  async function handleSumbit(e) {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:8080/api/todo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          task,
          description,
        }),
      });

      if (response.ok) {
        const result = await response.json();
        setTask("");
        setDescription("");
        fetchTodo();
      } else {
        console.error("Error submitting form");
      }
    } catch (err) {
      console.error(err);
    }
  }

  async function fetchTodo(e) {
    try {
      const response = await fetch("http://localhost:8080/api/todo");
      const data = await response.json();
      console.log("data", data);
      setTodos(data);
    } catch (err) {
      console.error("Error fetching Todo", err);
    }
  }

  async function handleDelete(todoId) {
    try {
      const reponse = await fetch(`http://localhost:8080/api/todo/${todoId}`, {
        method: "DELETE",
      });
      if (reponse.ok) {
        setTodos(todos.filter((todo) => todo._id !== todoId));
      } else {
        console.err("Error deleting todo");
      }
    } catch (err) {
      console.error(err);
    }
  }

  const Todos = () => {
    return (
      <div className="bg-black  rounded-2xl p-4 ">
        {todos.length === 0 ? (
          <p className="text-white flex items-center justify-center">
            No Tasks found
          </p>
        ) : (
          todos.map((todo, index) => {
            return (
              <div key={index} className=" w-96 bg-white p-4 rounded-2xl">
                <div className="flex justify-between  ">
                  {checkbox ? (
                    <h2 className="font-bold text-lg text-red-400 line-through ">
                      {todo.task}
                    </h2>
                  ) : (
                    <h2 className="font-bold text-lg  ">{todo.task}</h2>
                  )}
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={async () => {
                      const updateCompeleted = !todos.completed;

                      try {
                        await fetch(
                          `http://localhost:8080/api/todo/${todo._id}`,
                          {
                            method: "PATCH",
                            headers: {
                              "Contant-Type": "application/json",
                            },
                            body: JSON.stringify({
                              completed: updateCompeleted,
                            }),
                          }
                        );

                        // Update local state
                        const updatedTodo = todos.map((t, i) =>
                          i === index
                            ? { ...t, completed: updateCompeleted }
                            : t
                        );
                        setTodos(updatedTodo);
                      } catch (err) {
                        console.error("Failed to update todo completion", err);
                      }
                    }}
                  />
                </div>

                <div className="flex flex-row justify-between">
                  <p className="text-sm  flex w-64 ">{todo.description}</p>
                  <button
                    onClick={() => handleDelete(todo._id)}
                    className=" w-14 h-8 p-4 rounded-lg  text-white font-bold bg-red-700 flex justify-center items-center"
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    );
  };

  return (
    <div className="w-screen h-screen bg-black justify-center items-center flex">
      <div className="bg-white w-auto h-auto rounded-lg p-8">
        <h1 className="text-black p-4 font-black underline text-center text-2xl">
          ToDo App
        </h1>
        <div className="flex flex-col w-auto justify-center items-center">
          <CustomInput
            placeholder={"Task"}
            label={"To do"}
            value={task}
            onChange={(e) => setTask(e.target.value)}
            type={"text"}
          />
          <CustomInput
            placeholder={"Description"}
            label={"To do"}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            type={"text"}
          />
        </div>
        <CustomBtn title={"Sumbit"} onClick={handleSumbit} />
        <Todos />
      </div>
    </div>
  );
}

export default App;
