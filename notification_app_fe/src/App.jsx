import { useEffect, useState } from "react";
import "./App.css";

function App() {

  const [data, setData] = useState([]);

  useEffect(() => {

    fetch("https://dummyjson.com/users")
      .then(res => res.json())
      .then(result => setData(result.users));

  }, []);

  return (
    <div className="container">

      <h1>User List</h1>

      <div className="card-container">

        {data.map(user => (

          <div className="card" key={user.id}>
            <h2>{user.firstName}</h2>
            <p>{user.email}</p>
          </div>

        ))}

      </div>

    </div>
  );
}

export default App;