import React, { useState, useEffect } from "react";

function DoctorDashboard() {
  const [schedule, setSchedule] = useState([]);
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching doctor schedule & patient list
    setTimeout(() => {
      setSchedule([
        { id: 1, patient: "John Doe", time: "10:00 AM" },
        { id: 2, patient: "Mary Smith", time: "11:00 AM" },
      ]);
      setPatients([
        { id: 1, name: "John Doe", age: 30, condition: "Flu" },
        { id: 2, name: "Mary Smith", age: 25, condition: "Cold" }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) return <p>Loading doctor's data...</p>;

  return (
    <div style={{ padding: "24px" }}>
      <h1>Doctor Dashboard</h1>
      <section>
        <h2>Today's Schedule</h2>
        <ul>
          {schedule.map(s => (
            <li key={s.id}>
              {s.time} - {s.patient}
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Current Patients</h2>
        <ul>
          {patients.map(p => (
            <li key={p.id}>
              {p.name}, Age: {p.age}, Condition: {p.condition}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default DoctorDashboard;
