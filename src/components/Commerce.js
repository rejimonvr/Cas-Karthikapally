import React, { useEffect, useState } from "react";
import axios from "axios";

function Commerce() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/courses/commerce")
      .then(res => setCourses(res.data));
  }, []);

  return (
    <div className="container">
      <h2>Commerce Courses</h2>
      <ul>
        {courses.map((course, index) => (
          <li key={index}>{course}</li>
        ))}
      </ul>
    </div>
  );
}

export default Commerce;
