import { useEffect, useState } from "react";

import {
  Container,
  Card,
  CardContent,
  Typography,
  Button,
  MenuItem,
  Select,
  Box
} from "@mui/material";

import "./App.css";

function App() {

  const [notifications, setNotifications] = useState([]);
  const [page, setPage] = useState(1);
  const [type, setType] = useState("");

  const token =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhbS5zYy51NGNzZTIzMDUwQGFtLnN0dWRlbnRzLmFtcml0YS5lZHUiLCJleHAiOjE3NzgwNjUyNzYsImlhdCI6MTc3ODA2NDM3NiwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjMyY2E4YTM1LTEwZWEtNDZjNi1hZGZlLTllNWM3ZjY2MWNlZiIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6Im1hbm5hbSB2ZW5rYXRhIHN1YmJhcmFvIiwic3ViIjoiNDIyMzM1MjQtODBmNi00NWFiLWIzZDAtMDRiZmU5Nzk0MjA5In0sImVtYWlsIjoiYW0uc2MudTRjc2UyMzA1MEBhbS5zdHVkZW50cy5hbXJpdGEuZWR1IiwibmFtZSI6Im1hbm5hbSB2ZW5rYXRhIHN1YmJhcmFvIiwicm9sbE5vIjoiYW0uc2MudTRjc2UyMzA1MCIsImFjY2Vzc0NvZGUiOiJQVEJNbVEiLCJjbGllbnRJRCI6IjQyMjMzNTI0LTgwZjYtNDVhYi1iM2QwLTA0YmZlOTc5NDIwOSIsImNsaWVudFNlY3JldCI6ImVRS2VFamplZ0dOQ1BSbXkifQ.kT-De0sVbh_qG4yGSkN9p9H_v2za1GU5OUo5NAX0Ibo";

  useEffect(() => {

    let url =
      `http://20.244.56.144/evaluation-service/notifications?page=${page}&limit=10`;

    if (type !== "") {

      url += `&notification_type=${type}`;

    }

    fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
      }
    })

      .then((res) => res.json())

      .then((data) => {

        console.log(data);

        setNotifications(data.notifications || []);

      })

      .catch((error) => {

        console.log(error);

      });

  }, [page, type]);

  return (

    <Container maxWidth="md">

      <Typography
        variant="h3"
        className="title"
      >
        Campus Notifications
      </Typography>

      <Box className="topBar">

        <Select
          value={type}
          onChange={(e) => setType(e.target.value)}
          displayEmpty
          className="selectBox"
        >

          <MenuItem value="">
            All
          </MenuItem>

          <MenuItem value="Placement">
            Placement
          </MenuItem>

          <MenuItem value="Result">
            Result
          </MenuItem>

          <MenuItem value="Event">
            Event
          </MenuItem>

        </Select>

        <Button
          variant="contained"
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Previous
        </Button>

        <Button
          variant="contained"
          onClick={() => setPage(page + 1)}
        >
          Next
        </Button>

      </Box>

      {

        notifications.length > 0 ? (

          notifications.map((item) => (

            <Card
              key={item.ID}
              className="card"
            >

              <CardContent>

                <Typography
                  variant="h5"
                  className="type"
                >
                  {item.Type}
                </Typography>

                <Typography
                  variant="body1"
                  className="message"
                >
                  {item.Message}
                </Typography>

                <Typography
                  variant="body2"
                  className="time"
                >
                  {item.Timestamp}
                </Typography>

              </CardContent>

            </Card>

          ))

        ) : (

          <Typography className="noData">

            No Notifications Found

          </Typography>

        )

      }

    </Container>

  );
}

export default App;