import React, { useEffect, useState } from "react";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost/demo/output.php")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setUsers(data.data);
        }
      })
      .catch((err) => {
        console.error("Error fetching users:", err);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ maxWidth: 600, margin: "40px auto", fontFamily: "Arial" }}>
      <h2>Registered Users</h2>

      {loading && <p>Loading users...</p>}

      {!loading && users.length === 0 && <p>No users found.</p>}

      {!loading && users.length > 0 && (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: "20px",
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "#f2f2f2" }}>
              
              <th style={{ border: "1px solid #ccc", padding: "8px" }}>First Name</th>
              <th style={{ border: "1px solid #ccc", padding: "8px" }}>Last Name</th>
             
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.ifirst_named}>
                
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{user.first_name}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{user.last_name}</td>
                
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default UserList;