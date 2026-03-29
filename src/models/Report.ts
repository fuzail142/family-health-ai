import mongoose, { Schema, models } from 'mongoose';

const ReportSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  memberId: { type: Schema.Types.ObjectId, ref: 'FamilyMember', required: true },
  memberName: { type: String, required: true },
  title: { type: String, required: true },
  type: { type: String, required: true },
  fileData: { type: String, required: true },
  fileName: { type: String, required: true },
  fileType: { type: String, required: true },
  aiAnalysis: { type: String, default: '' },
  aiSummary: { type: String, default: '' },
  flags: [{ type: String }],
  uploadedAt: { type: Date, default: Date.now },
}, { timestamps: true });

export default models.Report || mongoose.model('Report', ReportSchema);