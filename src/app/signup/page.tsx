import { signup } from '../login/actions'
import Link from 'next/link'

type SignupPageProps = {
  searchParams: Promise<{ error?: string | string[] }>
}

export default async function SignupPage({ searchParams }: SignupPageProps) {
  const { error } = await searchParams

  return (
    <div className="flex-1 flex flex-col w-full px-8 sm:max-w-md justify-center gap-2 min-h-screen mx-auto">
      <Link href="/" className="absolute left-8 top-8 py-2 px-4 rounded-md no-underline text-foreground bg-btn-background hover:bg-btn-background-hover flex items-center group text-sm">
        ← Back to Home
      </Link>

      <form className="animate-in flex-1 flex flex-col w-full justify-center gap-2 text-foreground">
        <h1 className="text-2xl font-bold mb-6 text-center">Join ProFind</h1>

        {error === 'age' && (
          <p role="alert" className="rounded-md border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-800">
            You must confirm that you are at least 18 years old to create an account.
          </p>
        )}
        {error === 'signup' && (
          <p role="alert" className="rounded-md border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-800">
            We could not create your account. Check your details and try again.
          </p>
        )}

        <label className="text-md" htmlFor="full_name">Full Name / Business Name</label>
        <input
          className="rounded-md px-4 py-2 bg-inherit border mb-4"
          name="full_name"
          placeholder="John Doe or Doe Plumbing"
          required
        />
        
        <label className="text-md" htmlFor="email">Email</label>
        <input
          className="rounded-md px-4 py-2 bg-inherit border mb-4"
          name="email"
          placeholder="you@example.com"
          required
        />
        
        <label className="text-md" htmlFor="password">Password</label>
        <input
          className="rounded-md px-4 py-2 bg-inherit border mb-4"
          type="password"
          name="password"
          placeholder="••••••••"
          required
        />

        <label className="text-md" htmlFor="role">I am a:</label>
        <select name="role" className="rounded-md px-4 py-2 bg-inherit border mb-6" required>
          <option value="client">Client (Looking for a service)</option>
          <option value="contractor">Contractor (Offering a service)</option>
        </select>

        <label className="flex items-start gap-2 text-sm mb-6" htmlFor="adult_confirmation">
          <input
            id="adult_confirmation"
            type="checkbox"
            name="adult_confirmation"
            value="confirmed"
            required
            className="mt-1"
          />
          <span>I confirm that I am at least 18 years old.</span>
        </label>
        
        <button
          formAction={signup}
          className="bg-green-600 text-white rounded-md px-4 py-2 text-foreground mb-2 hover:bg-green-700"
        >
          Sign Up
        </button>
        
        <p className="text-center text-sm mt-4">
          Already have an account? <Link href="/login" className="text-blue-500 hover:underline">Log in</Link>
        </p>
      </form>
    </div>
  )
}