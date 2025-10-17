import { useForm } from 'react-hook-form';
import { useAuthStore } from '../../stores/auth';
import axios from 'axios';

export function SignupPage() {
  const { register, handleSubmit } = useForm<{ name: string; email: string; password: string; role: 'student' | 'alumni' | 'mentor' }>();
  const setToken = useAuthStore((s) => s.setToken);

  async function onSubmit(values: { name: string; email: string; password: string; role: 'student' | 'alumni' | 'mentor' }) {
    const res = await axios.post('/api/auth/signup', values);
    setToken(res.data.accessToken);
  }

  return (
    <div>
      <h1>Signup</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input placeholder="Name" {...register('name')} />
        <input placeholder="Email" {...register('email')} />
        <input placeholder="Password" type="password" {...register('password')} />
        <select {...register('role')}>
          <option value="student">Student</option>
          <option value="alumni">Alumni</option>
          <option value="mentor">Mentor</option>
        </select>
        <button type="submit">Create account</button>
      </form>
    </div>
  );
}
