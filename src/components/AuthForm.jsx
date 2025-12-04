import React, { useState } from 'react';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signInWithPopup, 
  updateProfile 
} from 'firebase/auth';
import { auth, googleProvider } from '../auth/Firebase';

export default function AuthForm() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [err, setErr] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setErr(null);

    if (isSignUp && password !== confirmPassword) {
      setErr('Passwords do not match');
      return;
    }

    try {
      if (isSignUp) {
        const userCred = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCred.user, { displayName: name });
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      // Navigation handled by Redux + onAuthStateChanged
    } catch (e) {
      setErr(e.message);
    }
  };

  const signInWithGoogle = async () => {
    setErr(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (e) {
      setErr(e.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#1C1C1E] p-4">
      <div className="w-full max-w-md sm:max-w-lg bg-[#2A2A2D] rounded-xl p-8 sm:p-10 shadow-xl flex flex-col gap-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-[#F5F5F5] text-center font-spacegrotesk">
          {isSignUp ? 'Sign Up' : 'Sign In'}
        </h2>

        <form onSubmit={submit} className="flex flex-col gap-4 font-dosis">
          {isSignUp && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={e => setName(e.target.value)}
              className="input placeholder-[#4ECDC4]"
              required
            />
          )}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="input placeholder-[#4ECDC4]"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="input placeholder-[#4ECDC4]"
            required
          />
          {isSignUp && (
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
              className="input placeholder-[#4ECDC4]"
              required
            />
          )}

          {err && <div className="text-[#FF6B6B] text-sm">{err}</div>}

          <button className="btn-primary w-full py-3 text-lg">{isSignUp ? 'Sign Up' : 'Sign In'}</button>
        </form>

        <button 
          onClick={signInWithGoogle} 
          className="btn-secondary w-full flex justify-center items-center gap-2 mt-2 py-3 text-lg"
        >
          Sign in with Google
        </button>

        <div className="text-center text-sm sm:text-base text-[#B0B0B0] mt-2">
          <button 
            onClick={() => setIsSignUp(s => !s)} 
            className="underline hover:text-[#FF6B6B] transition"
          >
            {isSignUp ? 'Already have an account? Sign In' : 'New? Create Account'}
          </button>
        </div>
      </div>
    </div>
  );
}
