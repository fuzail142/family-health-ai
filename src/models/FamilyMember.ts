import mongoose, { Schema, models } from 'mongoose';

const FamilyMemberSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  relationship: { type: String, required: true },
  dateOfBirth: { type: Date, required: true },
  gender: { type: String, enum: ['male', 'female', 'other'], required: true },
  bloodGroup: { type: String, default: '' },
  allergies: [{ type: String }],
  conditions: [{ type: String }],
  medications: [{ type: String }],
  avatar: { type: String, default: '' },
}, { timestamps: true });

export default models.FamilyMember || mongoose.model('FamilyMember', FamilyMemberSchema);