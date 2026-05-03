import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

// A simple list of specializations to assign to our dummy users
const specializations = [
  "Cardiologist", "Dentist", "Dermatologist", 
  "General Physician", "Neurologist", "Pediatrician", "Orthopedic"
];

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const limit = 9;

  // Simple debounce logic
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1); // Go back to page 1 when searching
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  // Fetch doctors from API using normal fetch
  useEffect(() => {
    const skip = (page - 1) * limit;
    let url = `https://dummyjson.com/users?limit=${limit}&skip=${skip}`;
    
    if (debouncedSearch !== '') {
      url = `https://dummyjson.com/users/search?q=${debouncedSearch}&limit=${limit}&skip=${skip}`;
    }

    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        // We map through the users and attach a fake specialization based on their ID
        const doctorsWithSpecialization = data.users.map((user) => {
          return {
            ...user,
            specialization: specializations[user.id % specializations.length]
          };
        });

        setDoctors(doctorsWithSpecialization);
        setTotal(data.total);
      })
      .catch((error) => console.error("Error fetching data: ", error));
  }, [debouncedSearch, page]);

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="container">
      <h2 style={{ textAlign: 'center' }}>Our Doctors</h2>
      
      {/* Search Input */}
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <input 
          type="text" 
          placeholder="Search for a doctor..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: '300px', display: 'inline-block' }}
        />
      </div>

      {/* Grid of Doctors */}
      <div className="grid">
        {doctors.map((doctor) => (
          <div key={doctor.id} className="card">
            <h3>{doctor.firstName} {doctor.lastName}</h3>
            <p style={{ color: 'gray' }}>{doctor.specialization}</p>
            <p>{doctor.email}</p>
            <Link to={`/doctors/${doctor.id}`}>
              <button className="btn-primary" style={{ width: '100%' }}>View Details</button>
            </Link>
          </div>
        ))}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="pagination">
          <button 
            disabled={page === 1} 
            onClick={() => setPage(page - 1)}
          >
            Previous
          </button>
          
          <span>Page {page} of {totalPages}</span>
          
          <button 
            disabled={page === totalPages} 
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Doctors;