import { Request, Response } from 'express';
import * as userService from '../services/userService';

export async function create(req: Request, res: Response) {
  const user = await userService.createUser(req.body);
  res.status(201).json(user);
}

export async function getById(req: Request, res: Response) {
  const user = await userService.getUserById(req.params.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
}

export async function update(req: Request, res: Response) {
  const user = await userService.updateUser(req.params.id, req.body);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
}

export async function remove(req: Request, res: Response) {
  const user = await userService.deleteUser(req.params.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json({ ok: true });
}

export async function search(req: Request, res: Response) {
  const { q, role, graduationYear, location, skills, page, limit } = req.query;
  const result = await userService.searchUsers({
    q: q as string | undefined,
    role: role as string | undefined,
    graduationYear: graduationYear ? Number(graduationYear) : undefined,
    location: location as string | undefined,
    skills: typeof skills === 'string' ? (skills as string).split(',') : (skills as string[] | undefined),
    page: page ? Number(page) : undefined,
    limit: limit ? Number(limit) : undefined,
  });
  res.json(result);
}
