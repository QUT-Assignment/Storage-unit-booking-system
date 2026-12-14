import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axiosInstance from '../axiosConfig';

const Tasks = () => {
const storageUnits = [
  {
    unitId: "SU001",
    location: "Sydney",
    unitSize: "Small",
    storageType: "Standard",
    price: 50,
    availability: "Available",
  },
  {
    unitId: "SU002",
    location: "Melbourne",
    unitSize: "Large",
    storageType: "Climate Controlled",
    price: 100,
    availability: "Available",
  },
  {
    unitId: "SU003",
    location: "Brisbane",
    unitSize: "Medium",
    storageType: "Standard",
    price: 75,
    availability: "Available",
  },
  {
    unitId: "SU004",
    location: "Perth",
    unitSize: "Medium",
    storageType: "Standard",
    price: 80,
    availability: "Not Available",
  },
];

const [location, setLocation] = useState("");
const [unitSize, setUnitSize] = useState("");
const [storageType, setStorageType] = useState("");
const [results, setResults] = useState(storageUnits);
const [bookingError, setBookingError] = useState("");
const { user } = useAuth();
const navigate = useNavigate();

// Payment story: "Book" creates a booking (Pending Payment) and opens the payment screen.
const handleBook = async (unitId) => {
  if (!user) {
    navigate('/login');
    return;
  }
  setBookingError("");
  try {
    const response = await axiosInstance.post(
      '/api/bookings',
      { unitId },
      { headers: { Authorization: `Bearer ${user.token}` } }
    );
    navigate(`/payment/${response.data._id}`);
  } catch (error) {
    setBookingError(error.response?.data?.message || 'Could not create booking.');
  }
};

const [results, setResults] = useState([]);
const [selectedUnit, setSelectedUnit] = useState(null);
const [searchPerformed, setSearchPerformed] = useState(false);
const handleSearch = () => {

  const startTime = performance.now();

  const filtered = storageUnits.filter((unit) => {

  const locationMatch =
    location === "" ||
    unit.location === location;

  const sizeMatch =
    unitSize === "" ||
    unit.unitSize === unitSize;

  const typeMatch =
    storageType === "" ||
    unit.storageType === storageType;

  return (
    locationMatch &&
    sizeMatch &&
    typeMatch
  );

});
console.log(filtered);
setResults(filtered);
setSelectedUnit(null);
setSearchPerformed(true);

  const endTime = performance.now();

  console.log(
    `Search completed in ${(endTime - startTime).toFixed(2)} ms`
  );

};
 return (
  <div className="container mx-auto p-6">

  <div
    style={{
      backgroundColor: "white",
      padding: "25px",
      borderRadius: "8px",
      boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
    }}
  >
    <h2
  style={{
    textAlign: "center",
    color: "#8B5A00",
    marginBottom: "25px",
    fontSize: "28px",
    fontWeight: "bold"
  }}
>
  Search Storage Units
</h2>
<div
  style={{
    display: "flex",
    gap: "40px",
    marginBottom: "20px",
    alignItems: "flex-end"
  }}
>
    <div style={{ marginBottom: "20px" }}>
      <label
  style={{
    fontWeight: "bold",
    color: "#8B5A00",
    marginBottom: "5px",
    display: "block"
  }}
>
  Location
</label>
      <br />
     <select
  value={location}
  onChange={(e) => setLocation(e.target.value)}
  style={{
    width: "180px",
    padding: "10px",
    border: "1px solid #d1d5db",
    borderRadius: "6px",
    backgroundColor: "#fff",
    fontSize: "14px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
  }}
>
        <option value="">Select Location</option>
<option value="Sydney">Sydney</option>
<option value="Melbourne">Melbourne</option>
<option value="Brisbane">Brisbane</option>
<option value="Perth">Perth</option>
      </select>
    </div>

    <div style={{ marginBottom: "20px" }}>
      <label
  style={{
    fontWeight: "bold",
    color: "#8B5A00",
    marginBottom: "5px",
    display: "block"
  }}
>
  Unit Size
</label>
      <br />
      <select
  value={unitSize}
  onChange={(e) => setUnitSize(e.target.value)}
  style={{
    width: "180px",
    padding: "10px",
    border: "1px solid #d1d5db",
    borderRadius: "6px",
    backgroundColor: "#fff",
    fontSize: "14px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
  }}
>
        <option value="">Select Size</option>
        <option value="Small">Small</option>
<option value="Medium">Medium</option>
<option value="Large">Large</option>
      </select>
    </div>

    <div style={{ marginBottom: "20px" }}>
      <label
  style={{
    fontWeight: "bold",
    color: "#8B5A00",
    marginBottom: "5px",
    display: "block"
  }}
>
  Storage Type
</label>
      <br />
      <select
  value={storageType}
  onChange={(e) => setStorageType(e.target.value)}
  style={{
    width: "180px",
    padding: "10px",
    border: "1px solid #d1d5db",
    borderRadius: "6px",
    backgroundColor: "#fff",
    fontSize: "14px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
  }}
>
        <option value="">Select Type</option>
        <option value="Standard">Standard</option>
        <option value="Climate Controlled">Climate Controlled</option>
      </select>
    </div>
    </div>
    <button
  onClick={handleSearch}
  style={{
    backgroundColor: "#1976d2",
    color: "white",
    padding: "10px 20px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold"
  }}
>
  Search
</button>
<button
  onClick={() => {
    setLocation("");
setUnitSize("");
setStorageType("");
setResults([]);
setSelectedUnit(null);
setSearchPerformed(false);
  }}
  style={{
    backgroundColor: "#6c757d",
    color: "white",
    padding: "10px 20px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    marginLeft: "10px"
  }}
>
  Clear
</button>
   <hr style={{ margin: "20px 0" }} />

{results.length === 0 && (
  <p
    style={{
      textAlign: "center",
      color: "#666",
      marginTop: "20px",
      fontWeight: "bold"
    }}
  >
    {!searchPerformed && (
  <p
    style={{
      textAlign: "center",
      color: "#666",
      marginTop: "20px",
      fontWeight: "bold"
    }}
  >
    Select search criteria and click Search to view storage units.
  </p>
)}

{searchPerformed && results.length === 0 && (
  <p
    style={{
      textAlign: "center",
      color: "red",
      marginTop: "20px",
      fontWeight: "bold"
    }}
  >
    No storage units found matching your search criteria.
  </p>
)}
  </p>
)}

<h3
  style={{
    color: "#8B5A00",
    marginBottom: "15px",
    textAlign: "center",
    fontSize: "22px",
    fontWeight: "bold"
  }}
>
  Search Results
</h3>

    {bookingError && (
      <p style={{ color: "red", textAlign: "center" }}>{bookingError}</p>
    )}

    <table
  style={{
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "20px",
    backgroundColor: "white"
  }}
>
      <thead
  style={{
    backgroundColor: "#8B5A00",
    color: "white"
  }}
>
        <tr>
          <th style={{ padding: "12px" }}>Unit ID</th>
          <th style={{ padding: "12px" }}>Location</th>
          <th style={{ padding: "12px" }}>Size</th>
          <th style={{ padding: "12px" }}>Storage Type</th>
          <th style={{ padding: "12px" }}>Price</th>
          <th style={{ padding: "12px" }}>Availability</th>
          <th style={{ padding: "12px" }}>Action</th>
        </tr>
      </thead>

      <tbody>
  {results.map((unit) => (
   <tr
  key={unit.unitId}
  style={{
    textAlign: "center",
    borderBottom: "1px solid #ddd"
  }}
>
  <td style={{ padding: "12px", textAlign: "center" }}>
  <input
  type="radio"
  name="selectedUnit"
  disabled={unit.availability !== "Available"}
  checked={
    selectedUnit &&
    selectedUnit.unitId === unit.unitId
  }
  onChange={() => setSelectedUnit(unit)}
/>
</td>


      <td style={{ padding: "12px" }}>{unit.unitId}</td>
      <td style={{ padding: "12px" }}>{unit.location}</td>

<td style={{ padding: "12px" }}>{unit.unitSize}</td>

<td style={{ padding: "12px" }}>{unit.storageType}</td>

<td style={{ padding: "12px" }}>
  ${unit.price}
</td>

<td
  style={{
    padding: "12px",
    color:
      unit.availability === "Available"
        ? "green"
        : "red",
    fontWeight: "bold"
  }}
>
  {unit.availability}
</td>
<td style={{ padding: "12px" }}>
  {unit.availability === "Available" && (
    <button
      onClick={() => handleBook(unit.unitId)}
      style={{
        backgroundColor: "#8B5A00",
        color: "white",
        padding: "6px 14px",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
        fontWeight: "bold"
      }}
    >
      Book
    </button>
  )}
</td>
    </tr>
  ))}
</tbody>
    </table>
<div
  style={{
    textAlign: "center",
    marginTop: "20px"
  }}
>
  <button
    disabled={!selectedUnit}
    style={{
      backgroundColor: selectedUnit
        ? "#28a745"
        : "#cccccc",
      color: "white",
      border: "none",
      padding: "10px 20px",
      borderRadius: "5px",
      cursor: selectedUnit
        ? "pointer"
        : "not-allowed",
      fontWeight: "bold"
    }}
    onClick={() =>
      alert(
        `Booking initiated for ${selectedUnit.unitId}`
      )
    }
  >
    Book Selected Unit
  </button>
</div>
</div>

</div>

);
};

export default Tasks;