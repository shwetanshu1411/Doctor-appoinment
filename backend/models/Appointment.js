import mongoose from 'mongoose';


const appointmentSchema = new mongoose.Schema(
{
user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
slot: { type: mongoose.Schema.Types.ObjectId, ref: 'Slot', required: true },
status: { type: String, enum: ['booked', 'completed', 'cancelled'], default: 'booked' },
notes: { type: String }
},
{ timestamps: true }
);


appointmentSchema.index({ user: 1, slot: 1 }, { unique: true });


export const Appointment = mongoose.model('Appointment', appointmentSchema);