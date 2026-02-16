import "./App.css";
import Home from "./components/Home";

import { BrowserRouter, Route, Routes } from "react-router-dom";
import PostTable from "./components/PostTable";
import UserTable from "./components/UserTable";
import CommentTable from "./components/CommentTable";
import MainLayout from "./components/MainLayout";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/pstTable" element={<PostTable />} />
          <Route path="/usrTable" element={<UserTable />} />
          <Route path="/cmtTable" element={<CommentTable />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
