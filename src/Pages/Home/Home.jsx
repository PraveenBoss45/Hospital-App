import React, { useState, useEffect } from "react";

function Home() {
  const [stats, setStats] = useState({});
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching hospital admin stats and user list
    setTimeout(() => {
      setStats({ totalDoctors: 15, totalPatients: 200, appointmentsToday: 38 });
      setUsers([
        { id: 1, username: "docsmith", role: "Doctor" },
        { id: 2, username: "janedoe", role: "Patient" },
        { id: 3, username: "admin1", role: "Admin" }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) return <p>Loading admin data...</p>;

  return (
    <div style={{ padding: "24px" }}>
      <h1>Admin Dashboard</h1>
      <section>
        <h2>Hospital Stats</h2>
        <ul>
          <li>Total Doctors: {stats.totalDoctors}</li>
          <li>Total Patients: {stats.totalPatients}</li>
          <li>Appointments Today: {stats.appointmentsToday}</li>
        </ul>
      </section>
      <section>
        <h2>User Management</h2>
        <ul>
          {users.map(u => (
            <li key={u.id}>
              {u.username} - {u.role}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default Home;
