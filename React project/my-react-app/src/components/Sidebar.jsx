import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="sideBar">
      <ul className="navList">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <a href="">Cases</a>
        </li>

        <li>
          <Link to='usrTable'>UserTable</Link>
        </li>
        <li>
          <Link to='/pstTable'>PostTable</Link>
        </li>
        <li>
          <Link to='cmtTable'>CommentTable</Link>
        </li>
      </ul>
    </aside>
  );
}
