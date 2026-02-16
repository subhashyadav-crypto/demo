export default function Header({ onAdd}) {
  // console.log(onAdd)
  return (
    <header className="mainHeader">
      <h1>Case Dashboard</h1>
      <button className="primaryBtn" onClick={onAdd}>
        + Create New Case
      </button>
    </header>
  );
}
