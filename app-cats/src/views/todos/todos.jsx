import { useEffect, useState } from "react";
import axios from 'axios';
import Todo from "../../components/todo/todo";

const Todos = () => {
  const [loading, setLoading] = useState(true);
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/todos')
      .then((todos) => {
        setLoading(false)
        setTodos(todos.data)
      })
      .catch((err) => {
        console.log(err)
      })
  }, [])

  return (
    <div className="container">
      <h1 className="my-2 text-center">TODOS</h1>
      <div className="container">
        {loading
          ? <p>Loading...</p>
          : (
            <div>
              {todos.map((todo) => {
                return (
                  <Todo
                    title={todo.title}
                    id={todo.id}
                    userId={todo.userId}
                    completed={todo.completed}
                  />
                )
              })}
            </div>
          )
        }
      </div>
    </div>
  )
}

export default Todos
