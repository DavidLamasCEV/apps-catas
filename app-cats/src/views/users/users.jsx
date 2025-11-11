import axios from "axios";
import { useEffect, useState } from "react";
import User from "../../components/user/user";
import { useNavigate } from "react-router-dom";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('https://cataas.com/cat')
      .then((response) => {
        console.log(response);
        setUsers(response.data)
      })
      .catch((err) => {
        navigate('/404');
        setError(true)
      })
      .finally(() => {
        setLoading(false);
      })
  }, [])

  console.log(users)

  return (
    <div>
      <h1 className="my-2 text-center">USERS</h1>
      {loading
        ? <p>Loading...</p>
        : (
          <div>
            {users.map((user) => {
              return (
                <User
                  key={user.id}
                  id={user.id}
                  email={user.email}
                  phone={user.phone}
                  name={user.name}
                />
              )
            })}
          </div>
        )
      }
      {
        error && <div className="bg-danger text-center text-white p-3">ERROR</div>
      }
    </div>
  )
}

export default Users;
