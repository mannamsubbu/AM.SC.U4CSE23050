const token = "YOUR_ACCESS_TOKEN";

async function Log(stack, level, packageName, message) {

  const data = {
    stack,
    level,
    package: packageName,
    message
  };

  try {

    const response = await fetch(
      "http://20.207.122.201/evaluation-service/logs",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(data)
      }
    );

    const result = await response.json();

    console.log(result);

  } catch (error) {

    console.log(error);

  }
}

export default Log;