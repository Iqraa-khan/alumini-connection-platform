import mongoose, { Schema, Document } from 'mongoose';

export type UserRole = 'admin' | 'student' | 'alumni' | 'mentor';

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  graduationYear?: number;
  branch?: string;
  bio?: string;
  location?: string;
  company?: string;
  skills?: string[];
  socialLinks?: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    website?: string;
  };
  avatar?: {
    url: string;
    publicId?: string;
  };
  emailVerified: boolean;
  verificationToken?: string;
  resetPasswordToken?: string;
  resetPasswordExpires?: Date;
  tokenVersion: number;
  points: number;
  badges: string[];
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true },
    password: { type: String },
    role: { type: String, enum: ['admin', 'student', 'alumni', 'mentor'], default: 'student', index: true },
    graduationYear: { type: Number, index: true },
    branch: String,
    bio: String,
    location: { type: String, index: true },
    company: String,
    skills: [{ type: String, index: true }],
    socialLinks: {
      github: String,
      linkedin: String,
      twitter: String,
      website: String,
    },
    avatar: {
      url: String,
      publicId: String,
    },
    emailVerified: { type: Boolean, default: false },
    verificationToken: String,
    resetPasswordToken: String,
    resetPasswordExpires: Date,
    tokenVersion: { type: Number, default: 0 },
    points: { type: Number, default: 0 },
    badges: { type: [String], default: [] },
  },
  { timestamps: true }
);

UserSchema.index({ name: 'text', bio: 'text', skills: 'text', company: 'text', location: 'text' });

export const User = mongoose.model<IUser>('User', UserSchema);
