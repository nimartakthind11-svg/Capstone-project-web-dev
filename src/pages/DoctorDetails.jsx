import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

// Reusing the same list from Doctors.jsx
const specializations = [
  "Cardiologist", "Dentist", "Dermatologist", 
  "General Physician", "Neurologist", "Pediatrician", "Orthopedic"
];

const timeSlots = [
  "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"
];

const DoctorDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { bookAppointment } = useContext(AppContext);
  
  const [doctor, setDoctor] = useState(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  useEffect(() => {
    fetch(`https://dummyjson.com/users/${id}`)
      .then((response) => response.json())
      .then((data) => {
        // Attach the fake specialization so it matches the list page
        data.specialization = specializations[data.id % specializations.length];
        setDoctor(data);
      })
      .catch((error) => console.error("Error fetching doctor:", error));
  }, [id]);

  const handleBookAppointment = () => {
    if (date === "" || time === "") {
      alert("Please select both date and time!");
      return;
    }
    
    // Call our context function to save it
    bookAppointment(doctor, time, date, doctor.specialization);
    alert("Appointment Booked!");
    navigate("/dashboard");
  };

  if (!doctor) return <div className="container">Loading...</div>;

  return (
    <div className="container" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <button onClick={() => navigate('/doctors')} style={{ marginBottom: '20px' }}>
        Back to Doctors
      </button>

      <div className="card">
        <h2>Dr. {doctor.firstName} {doctor.lastName}</h2>
        <p style={{ color: 'gray', fontSize: '18px' }}>{doctor.specialization}</p>
        <hr style={{ margin: '20px 0' }} />

        <h3>Book an Appointment</h3>
        
        <div style={{ textAlign: 'left', marginBottom: '15px' }}>
          <label>Select Date:</label>
          <input 
            type="date" 
            value={date} 
            onChange={(e) => setDate(e.target.value)} 
          />
        </div>

        <div style={{ textAlign: 'left', marginBottom: '20px' }}>
          <label>Select Time:</label>
          <select value={time} onChange={(e) => setTime(e.target.value)}>
            <option value="">-- Choose a time slot --</option>
            {timeSlots.map((slot, index) => (
              <option key={index} value={slot}>{slot}</option>
            ))}
          </select>
        </div>

        <button className="btn-primary" style={{ width: '100%' }} onClick={handleBookAppointment}>
          Confirm Booking
        </button>
      </div>
    </div>
  );
};

export default DoctorDetails;
