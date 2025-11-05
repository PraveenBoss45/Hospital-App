import React, { useState } from "react";

const Feedback = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    rating: "",
    comments: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const [feedbackList, setFeedbackList] = useState(
    JSON.parse(localStorage.getItem("hospitalFeedbackList") || "[]")
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const errs = {};
    if (!formData.name) errs.name = "Name is required";
    if (!formData.email) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      errs.email = "Email is invalid";
    if (!formData.rating) errs.rating = "Rating is required";
    if (!formData.comments) errs.comments = "Comments are required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      const feedbackEntry = {
        ...formData,
        date: new Date().toLocaleString(),
      };
      const updatedList = [...feedbackList, feedbackEntry];
      setFeedbackList(updatedList);
      localStorage.setItem(
        "hospitalFeedbackList",
        JSON.stringify(updatedList)
      );
      setSubmitted(true);
      setFormData({ name: "", email: "", rating: "", comments: "" });
      setTimeout(() => setSubmitted(false), 2500);
    }
  };

  return (
    <div style={{ padding: 24, marginTop: 64 }}>
      <h2>Patient Feedback Form</h2>
      {submitted && <p style={{ color: "green" }}>Thank you for your feedback!</p>}
      <form onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="name">Your Name: </label>
          <input
            type="text"
            name="name"
            id="name"
            value={formData.name}
            onChange={handleChange}
            autoComplete="off"
          />
          {errors.name && <span style={{ color: "red" }}>{errors.name}</span>}
        </div>

        <div>
          <label htmlFor="email">Email Address: </label>
          <input
            type="email"
            name="email"
            id="email"
            value={formData.email}
            onChange={handleChange}
            autoComplete="off"
          />
          {errors.email && <span style={{ color: "red" }}>{errors.email}</span>}
        </div>

        <div>
          <label htmlFor="rating">Rate Your Experience: </label>
          <select
            name="rating"
            id="rating"
            value={formData.rating}
            onChange={handleChange}
          >
            <option value="">Select</option>
            <option value="1">1 - Poor</option>
            <option value="2">2 - Fair</option>
            <option value="3">3 - Good</option>
            <option value="4">4 - Very good</option>
            <option value="5">5 - Excellent</option>
          </select>
          {errors.rating && (
            <span style={{ color: "red" }}>{errors.rating}</span>
          )}
        </div>

        <div>
          <label htmlFor="comments">Comments/Feedback: </label>
          <textarea
            name="comments"
            id="comments"
            value={formData.comments}
            onChange={handleChange}
            rows={4}
            cols={40}
            autoComplete="off"
            placeholder="Describe your experience or suggestions"
          />
          {errors.comments && (
            <span style={{ color: "red" }}>{errors.comments}</span>
          )}
        </div>

        <button type="submit">Submit Feedback</button>
      </form>
    </div>
  );
};

export default Feedback;
