// appointmentBooking.js

import React, { useState } from 'react';
import axios from 'axios';

const AppointmentBooking = () => {
    const [user, setUser] = useState('');
    const [service, setService] = useState('');
    const [appointmentTime, setAppointmentTime] = useState('');
    const [status, setStatus] = useState('');

    const bookAppointment = async () => {
        const data = await bookAppointment(user, service, appointmentTime, status);
        // Handle appointment booking response
    };

    return (
        <div>
            <h1>Appointment Booking</h1>
            <form onSubmit={bookAppointment}>
                <div>
                    <label>User ID:</label>
                    <input
                        type="text"
                        value={user}
                        onChange={(e) => setUser(e.target.value)}
                    />
                </div>
                <div>
                    <label>Service:</label>
                    <input
                        type="text"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                    />
                </div>
                <div>
                    <label>Appointment Time:</label>
                    <input
                        type="datetime-local"
                        value={appointmentTime}
                        onChange={(e) => setAppointmentTime(e.target.value)}
                    />
                </div>
                <div>
                    <label>Status:</label>
                    <input
                        type="text"
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                    />
                </div>
                <button type="submit">Book Appointment</button>
            </form>
        </div>
    );
};

export default AppointmentBooking;
