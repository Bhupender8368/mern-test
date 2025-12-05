import React, { useEffect, useState } from "react";
import axios from "axios";
// import "App.css";

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refresh, setRefresh] = useState(false);

  const handleApply = async () => {
    // write your code here
  };

  const handleRating = async () => {
    // write your code here
  };

  const handleAddRating = async (id) => {
    // write your code here
  };

  const handleDelete = async (id) => {
    // write your code here
  };
  return (
    <div className="home">
      <header>
        <h1>ABC Learning</h1>
      </header>
      {/* write your code here */}
      <div className="cardContainer">
        <div className="card">
          <div className="header">
            <li data-testid="course-name"></li>
            <li data-testid="course-dept"></li>
            <li data-testid="course-description"></li>
          </div>
          <li>
            Rate:
            <select className="rating" name="rating" data-testid="select-box">
              <option>-Select-</option>
              <option>1</option>
              <option>2</option>
              <option>3</option>
              <option>4</option>
              <option>5</option>
            </select>
          </li>
          <button className="rate" data-testid="add-rate">
            Add
          </button>
          <button className="drop" data-testid="drop">
            Drop Course
          </button>
          <li data-testid="edit-course"></li>
          <button className="btn">Edit</button>
          <li data-testid="delete-course"></li>
          <button className="btn" data-testid="delete">
            Delete
          </button>
        </div>
        <div className="btn-grp">
          <button className="btn" data-testid="apply">
            Apply
          </button>
        </div>
      </div>
      <div className="footer">
        <li data-testid="footer"></li>
      </div>
    </div>
  );
}

export default Home;
