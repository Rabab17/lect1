import { useEffect, useState } from "react";

export default function Effect() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(function (response) {
        return response.json();
      })
      .then(function (data) {
        setData(data);
        console.log(data);
      })
      .catch(function (error) {
        console.error(error);
      });

  }, []);

  return (
    <>
      {data.map((user) => (
        <div key={user.id}>
          <p>{user.name}</p>
          <p>{user.email}</p>
        </div>
      ))}
    </>
  );
}
// map((user) => {})