import React, { useEffect, useState } from "react";
import axios from "axios";

function Management() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/courses/management")
      .then(res => setCourses(res.data));
  }, []);

  return (
    <div className="container">
      <h2>Management Courses</h2>
      <ul>
        {courses.map((course, index) => (
          <li key={index}>{course}</li>
        ))}
      </ul>
    </div>
  );
}

export default Management;
