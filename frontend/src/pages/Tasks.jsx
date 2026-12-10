import React from 'react';

const Tasks = () => {

 return (
  <div className="container mx-auto p-6">
    <h2>Search Storage Units</h2>

    <div style={{ marginBottom: "20px" }}>
      <label>Location</label>
      <br />
      <select>
        <option>Select Location</option>
        <option>Sydney</option>
        <option>Melbourne</option>
        <option>Brisbane</option>
      </select>
    </div>

    <div style={{ marginBottom: "20px" }}>
      <label>Unit Size</label>
      <br />
      <select>
        <option>Select Size</option>
        <option>Small</option>
        <option>Medium</option>
        <option>Large</option>
      </select>
    </div>

    <div style={{ marginBottom: "20px" }}>
      <label>Storage Type</label>
      <br />
      <select>
        <option>Select Type</option>
        <option>Standard</option>
        <option>Climate Controlled</option>
      </select>
    </div>

    <button>
      Search
    </button>

    <hr style={{ margin: "20px 0" }} />

    <h3>Search Results</h3>

    <table border="1" cellPadding="10">
      <thead>
        <tr>
          <th>Unit ID</th>
          <th>Location</th>
          <th>Size</th>
          <th>Storage Type</th>
          <th>Price</th>
          <th>Availability</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td>SU001</td>
          <td>Sydney</td>
          <td>Small</td>
          <td>Standard</td>
          <td>$50</td>
          <td>Available</td>
        </tr>
      </tbody>
    </table>
  </div>
);

};

export default Tasks;