import { useForm } from 'react-hook-form';
import { useAuthStore } from '../../stores/auth';
import axios from 'axios';

export function LoginPage() {
  const { register, handleSubmit } = useForm<{ email: string; password: string }>();
  const setToken = useAuthStore((s) => s.setToken);

  async function onSubmit(values: { email: string; password: string }) {
    const res = await axios.post('/api/auth/login', values);
    setToken(res.data.accessToken);
  }

  return (
    <div>
      <h1>Login</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input placeholder="Email" {...register('email')} />
        <input placeholder="Password" type="password" {...register('password')} />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
