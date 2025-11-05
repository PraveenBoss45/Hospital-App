import React, { useState, useEffect } from "react";

function PatientDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching data API
    setTimeout(() => {
      setAppointments([
        { id: 1, date: "2025-10-25", doctor: "Dr. Praveen", status: "Confirmed" },
        { id: 2, date: "2025-11-01", doctor: "Dr. Rohit", status: "Pending" }
      ]);
      setRecords([
        { id: 1, title: "Blood Test", date: "2025-09-15", result: "Normal" },
        { id: 2, title: "X-Ray", date: "2025-08-10", result: "Clear" }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) return <p>Loading patient data...</p>;

  return (
    <div style={{ padding: "24px" }}>
      <h1>Patient Dashboard</h1>
      <section>
        <h2>Upcoming Appointments</h2>
        <ul>
          {appointments.map(a => (
            <li key={a.id}>
              {a.date} with {a.doctor} ({a.status})
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Medical Records</h2>
        <ul>
          {records.map(r => (
            <li key={r.id}>
              {r.title} ({r.date}): {r.result}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default PatientDashboard;
