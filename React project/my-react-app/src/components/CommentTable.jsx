import { useEffect, useState } from "react";
import axios from "axios";

export default function CommentTable() {
  const [cmt, setCmt] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/comments")
      .then((res) => {
        setCmt(res.data);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <table className="caseTable">
      <thead>
        <tr>
          <th>Id</th>
          <th>Name</th>
          <th>Email</th>
        </tr>
      </thead>
      <tbody>
        {cmt.map((c) => (
          <tr key={c.id}>
            <td>{c.id}</td>
            <td>{c.name}</td>
            <td>{c.email}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
