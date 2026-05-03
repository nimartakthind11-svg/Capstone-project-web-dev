import React, { createContext, useState } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [appointments, setAppointments] = useState([]);

  const bookAppointment = (doctor, timeSlot, date, specialization) => {
    const newAppointment = {
      id: Date.now().toString(), // Unique ID for the appointment
      doctorId: doctor.id,
      doctorName: `${doctor.firstName} ${doctor.lastName}`,
      specialization: specialization,
      timeSlot: timeSlot,
      date: date,
    };
    
    // Add the new appointment to the list
    setAppointments([...appointments, newAppointment]);
  };

  const cancelAppointment = (id) => {
    // Filter out the appointment with the matching id
    const updatedAppointments = appointments.filter((app) => app.id !== id);
    setAppointments(updatedAppointments);
  };

  return (
    <AppContext.Provider value={{ appointments, bookAppointment, cancelAppointment }}>
      {children}
    </AppContext.Provider>
  );
};
