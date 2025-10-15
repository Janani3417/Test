import React, { useState, useEffect } from "react";

function App() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [message, setMessage] = useState("");
  const [users, setUsers] = useState([]);

  // Fetch users from PHP
  const fetchUsers = async () => {
    const res = await fetch("http://localhost/demo/output.php");
    const data = await res.json();
    if (data.success) {
      setUsers(data.data);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("http://localhost/demo/demo.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ firstName, lastName }),
    });

    const data = await response.json();
    setMessage(data.message);

    if (data.success) {
      setFirstName("");
      setLastName("");
      fetchUsers(); // refresh list
    }
  };

  return (
    <div style={{ maxWidth: 500, margin: "40px auto", fontFamily: "Arial" }}>
      <h2>React + PHP + MySQL</h2>
      <form onSubmit={handleSubmit}>
        <label>First Name:</label><br />
        <input
          type="text"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          style={{ width: "100%", marginBottom: 10 }}
        /><br />

        <label>Last Name:</label><br />
        <input
          type="text"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          style={{ width: "100%", marginBottom: 10 }}
        /><br />

        <button type="submit">Save</button>
      </form>

      {message && (
        <p style={{ color: "green", marginTop: "10px" }}>{message}</p>
      )}

      <hr />

      <h3>Saved Users</h3>
      <ul>
        {users.length > 0 ? (
          users.map((user) => (
            <li key={user.id}>
              {user.first_name} {user.last_name} — {user.created_at}
            </li>
          ))
        ) : (
          <p>No users found.</p>
        )}
      </ul>
    </div>
  );
}

export default App;