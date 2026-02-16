import { useEffect, useState } from "react";

export default function PostTable() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => response.json())
      .then((json) => setData(json))
      .catch((err) => console.error(err));
  }, []);
  console.log(data);
  return (
    <table className="caseTable">
      <thead>
        <tr>
          <th>Id</th>
          <th>Title</th>
          <th>Body</th>
        </tr>
      </thead>
      <tbody>
        {data.map((c) => (
          <tr key={c.id}>
            <td>{c.id}</td>
            <td>{c.title}</td>
            <td>{c.body}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
