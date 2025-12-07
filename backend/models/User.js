import mongoose from 'mongoose';


const userSchema = new mongoose.Schema(
{
clerkUserId: { type: String, required: true, unique: true },
name: { type: String },
email: { type: String, index: true },
phone: { type: String },
},
{ timestamps: true }
);


export const User = mongoose.model('User', userSchema);