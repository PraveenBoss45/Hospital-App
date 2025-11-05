import React from "react";

const FeedbackSubmissions = () => {
  const feedbackList = JSON.parse(localStorage.getItem("hospitalFeedbackList") || "[]");
  return (
    <div style={{ padding: 24, marginTop: 64 }}>
      <h2>All Submitted Feedback</h2>
      <ul>
        {feedbackList.length === 0 && <li>No feedback submitted yet.</li>}
        {feedbackList.map((item, idx) => (
          <li key={idx} style={{ marginBottom: 16 }}>
            <b>{item.date}</b> <br/>
            <b>Name:</b> {item.name}, <b>Email:</b> {item.email}, <b>Rating:</b> {item.rating} <br/>
            <b>Comments:</b> {item.comments}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FeedbackSubmissions;
