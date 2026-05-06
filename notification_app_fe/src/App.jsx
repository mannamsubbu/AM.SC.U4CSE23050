import { useEffect, useState } from "react";
import "./App.css";

function App() {

  const [notifications, setNotifications] = useState([]);

  const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhbS5zYy51NGNzZTIzMDUwQGFtLnN0dWRlbnRzLmFtcml0YS5lZHUiLCJleHAiOjE3NzgwNjQ1ODAsImlhdCI6MTc3ODA2MzY4MCwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjM3MDYyY2RlLWM4ZGEtNDI4Yi1iNTljLThlNzVkOWU4ODkwNSIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6Im1hbm5hbSB2ZW5rYXRhIHN1YmJhcmFvIiwic3ViIjoiNDIyMzM1MjQtODBmNi00NWFiLWIzZDAtMDRiZmU5Nzk0MjA5In0sImVtYWlsIjoiYW0uc2MudTRjc2UyMzA1MEBhbS5zdHVkZW50cy5hbXJpdGEuZWR1IiwibmFtZSI6Im1hbm5hbSB2ZW5rYXRhIHN1YmJhcmFvIiwicm9sbE5vIjoiYW0uc2MudTRjc2UyMzA1MCIsImFjY2Vzc0NvZGUiOiJQVEJNbVEiLCJjbGllbnRJRCI6IjQyMjMzNTI0LTgwZjYtNDVhYi1iM2QwLTA0YmZlOTc5NDIwOSIsImNsaWVudFNlY3JldCI6ImVRS2VFamplZ0dOQ1BSbXkifQ.8p5cMN4x720WViwnyTJYXT33-4KjKu5HL8NNeRH9yRQ";

  useEffect(() => {

    fetch(
      "http://20.207.122.201/evaluation-service/notifications",
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )
      .then(res => res.json())
      .then(data => {

        const items = data.notifications;

        const priorityOrder = {
          Placement: 3,
          Result: 2,
          Event: 1
        };

        const sorted = items.sort((a, b) => {

          if (
            priorityOrder[b.Type] !==
            priorityOrder[a.Type]
          ) {

            return (
              priorityOrder[b.Type] -
              priorityOrder[a.Type]
            );
          }

          return (
            new Date(b.Timestamp) -
            new Date(a.Timestamp)
          );

        });

        setNotifications(sorted.slice(0, 10));

      });

  }, []);

  return (

    <div className="container">

      <h1>Priority Notifications</h1>

      {notifications.map(item => (

        <div className="card" key={item.ID}>

          <h2>{item.Type}</h2>

          <p>{item.Message}</p>

          <small>{item.Timestamp}</small>

        </div>

      ))}

    </div>
  );
}

export default App;