const Appointment = require('../models/Appointment');

exports.createAppointment = async (req, res) => {
    const { user, service, appointmentTime, status } = req.body;

    try {
        const newAppointment = new Appointment({
            user,
            service,
            appointmentTime,
            status,
        });

        const appointment = await newAppointment.save();
        res.json(appointment);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.getAppointmentById = async (req, res) => {
    try {
        const appointment = await Appointment.findById(req.params.id);
        if (!appointment) {
            return res.status(404).json({ msg: 'Appointment not found' });
        }
        res.json(appointment);
    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ msg: 'Appointment not found' });
        }
        res.status(500).send('Server error');
    }
};
