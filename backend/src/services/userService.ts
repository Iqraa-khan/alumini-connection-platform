import { FilterQuery } from 'mongoose';
import { IUser, User } from '../models/User';

export async function createUser(data: Partial<IUser>) {
  const user = new User(data);
  return user.save();
}

export async function findUserByEmail(email: string) {
  return User.findOne({ email });
}

export async function getUserById(id: string) {
  return User.findById(id);
}

export async function updateUser(id: string, updates: Partial<IUser>) {
  return User.findByIdAndUpdate(id, updates, { new: true });
}

export async function deleteUser(id: string) {
  return User.findByIdAndDelete(id);
}

export async function searchUsers(params: {
  q?: string;
  role?: string;
  graduationYear?: number;
  location?: string;
  skills?: string[];
  page?: number;
  limit?: number;
}) {
  const { q, role, graduationYear, location, skills, page = 1, limit = 20 } = params;
  const filter: FilterQuery<IUser> = {};
  if (role) filter.role = role as any;
  if (graduationYear) filter.graduationYear = graduationYear;
  if (location) filter.location = { $regex: location, $options: 'i' };
  if (skills?.length) filter.skills = { $in: skills };

  const query = q ? User.find({ $text: { $search: q }, ...filter }) : User.find(filter);
  const [items, total] = await Promise.all([
    query
      .skip((page - 1) * limit)
      .limit(limit)
      .select('-password -verificationToken -resetPasswordToken -resetPasswordExpires'),
    User.countDocuments(filter),
  ]);

  return { items, total, page, limit };
}
