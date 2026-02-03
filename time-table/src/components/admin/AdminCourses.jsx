import React, { useState } from 'react';

const AdminCourses = () => {
  const [courses, setCourses] = useState([
    { id: 'CS101', name: 'Data Structures', type: 'Theory', hours: 4 },
    { id: 'CS102', name: 'Database Systems', type: 'Lab', hours: 3 },
    { id: 'CS103', name: 'Operating Systems', type: 'Theory', hours: 4 },
  ]);
  const [showForm, setShowForm] = useState(false);

  return (
    <div>
      <div className="page-header">
        <h1>Course Management</h1>
        <button className="action-btn" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Close Form' : 'Add New Course'}
        </button>
      </div>

      {showForm && (
        <div className="form-card">
          <h3>Add Course Details</h3>
          <form onSubmit={(e) => { e.preventDefault(); alert("Course Added!"); setShowForm(false); }}>
            <div className="form-group">
              <label>Course Code</label>
              <input type="text" placeholder="e.g. CS101" required />
            </div>
            <div className="form-group">
              <label>Course Name</label>
              <input type="text" placeholder="e.g. Data Analysis" required />
            </div>
            <div className="form-group">
              <label>Type</label>
              <select>
                <option>Theory</option>
                <option>Lab</option>
                <option>Elective</option>
              </select>
            </div>
            <div className="form-group">
              <label>Weekly Hours</label>
              <input type="number" min="1" max="10" defaultValue="4" />
            </div>
            <div className="form-actions">
              <button type="button" className="cancel-btn" onClick={() => setShowForm(false)}>Cancel</button>
              <button type="submit" className="action-btn">Save Course</button>
            </div>
          </form>
        </div>
      )}

      {!showForm && (
      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Course Name</th>
              <th>Type</th>
              <th>Hours/Week</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course) => (
              <tr key={course.id}>
                <td>{course.id}</td>
                <td>{course.name}</td>
                <td>{course.type}</td>
                <td>{course.hours}</td>
                <td>
                  <button style={{marginRight: '10px'}}>Edit</button>
                  <button style={{color: 'red'}}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      )}
    </div>
  );
};

export default AdminCourses;
