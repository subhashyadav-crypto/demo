import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Header from "./Header";
import CaseTable from "./CaseTable";
import { addCase, updateCase, deleteCase } from "../redux/action";

export default function Home() {
  const dispatch = useDispatch();

  const cases = useSelector((state) => state.cases.cases);

  const [isOpen, setIsOpen] = useState(false);
  const [editingCase, setEditingCase] = useState(null);

  const [form, setForm] = useState({
    title: "",
    category: "Criminal",
    status: "Pending",
  });

  const openNewCase = () => {
    setEditingCase(null);
    setForm({ title: "", category: "Criminal", status: "Pending" });
    setIsOpen(true);
  };

  const openEditCase = (caseItem) => {
    setEditingCase(caseItem);
    setForm(caseItem);
    setIsOpen(true);
  };

  
  const saveCase = () => {
    if (!form.title.trim()) {
      alert("Please fill all fields");
      return;
    }

    if (editingCase) {
      dispatch(updateCase({ ...form, id: editingCase.id }));
    } else {
      dispatch(
        addCase({
          ...form,
          id: Math.floor(Math.random() * 10000),
        })
      );
    }

    setIsOpen(false);
  };

  const removeCase = (id) => {
    if (confirm("Delete this case?")) {
      dispatch(deleteCase(id));
    }
  };

  const viewCase = (c) => {
    alert(
      `Case ID: ${c.id}\nTitle: ${c.title}\nCategory: ${c.category}\nStatus: ${c.status}`
    );
  };

  return (
    <div className="appLayout">
      <main className="mainContent">
        <Header onAdd={openNewCase} />
        <CaseTable
          cases={cases}
          onView={viewCase}
          onDelete={removeCase}
          onEdit={openEditCase}
        />
      </main>

      {isOpen && (
        <div className="modalOverlay">
          <div className="modal">
            <h2>{editingCase ? "Edit Case" : "Add Case"}</h2>

            <input
              placeholder="Case Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />

            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              <option>Criminal</option>
              <option>Civil</option>
              <option>Insolvency</option>
            </select>

            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            >
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>

            <div className="dialogActions">
              <button onClick={saveCase}>Save</button>
              <button onClick={() => setIsOpen(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
