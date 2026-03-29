import mongoose, { Schema, models } from 'mongoose';

const VitalSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  memberId: { type: Schema.Types.ObjectId, ref: 'FamilyMember', required: true },
  memberName: { type: String, required: true },
  type: {
    type: String,
    enum: ['blood_pressure', 'blood_sugar', 'heart_rate', 'weight', 'temperature', 'oxygen'],
    required: true,
  },
  value: { type: Number, required: true },
  unit: { type: String, required: true },
  systolic: { type: Number },
  diastolic: { type: Number },
  notes: { type: String, default: '' },
  recordedAt: { type: Date, default: Date.now },
}, { timestamps: true });

export default models.Vital || mongoose.model('Vital', VitalSchema);