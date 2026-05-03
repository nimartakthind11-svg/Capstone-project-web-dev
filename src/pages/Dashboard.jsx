import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

const Dashboard = () => {
  const { appointments, cancelAppointment } = useContext(AppContext);

  return (
    <div className="container">
      <h2 style={{ textAlign: 'center' }}>My Appointments</h2>

      {appointments.length === 0 ? (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
          <h3>No appointments booked yet.</h3>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {appointments.map((app) => (
            <div key={app.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', textAlign: 'left' }}>
              <div>
                <h3 style={{ margin: '0 0 5px 0' }}>Dr. {app.doctorName}</h3>
                <p style={{ margin: '0 0 10px 0', color: 'gray' }}>{app.specialization}</p>
                <p style={{ margin: '0' }}>
                  <strong>Date:</strong> {app.date} <br/>
                  <strong>Time:</strong> {app.timeSlot}
                </p>
              </div>
              
              <button 
                className="btn-danger" 
                onClick={() => cancelAppointment(app.id)}
              >
                Cancel
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;