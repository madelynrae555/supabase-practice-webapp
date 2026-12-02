import { Navigate, Routes, Route } from 'react-router-dom'
import TodosPage from './pages/TodosPage.jsx'
import SignInPage from './pages/SignInPage.jsx'
import SignUpPage from './pages/SignUpPage.jsx'
import { useUser } from './lib/auth.jsx'

// Shown for a split second while Supabase says who is signed in.
function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100">
      <p className="text-slate-500">One moment…</p>
    </main>
  )
}

// Only signed-in people may see the todo list.
function SignedIn({ children }) {
  const user = useUser()
  if (user === undefined) return <Loading />
  if (user === null) return <Navigate to="/signin" replace />
  return children
}

// Someone who is already signed in doesn't need the sign-in pages.
function SignedOut({ children }) {
  const user = useUser()
  if (user === undefined) return <Loading />
  if (user) return <Navigate to="/" replace />
  return children
}

// One page per address:
//   /          the todo list
//   /signin    sign in
//   /signup    create an account
export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <SignedIn>
            <TodosPage />
          </SignedIn>
        }
      />
      <Route
        path="/signin"
        element={
          <SignedOut>
            <SignInPage />
          </SignedOut>
        }
      />
      <Route
        path="/signup"
        element={
          <SignedOut>
            <SignUpPage />
          </SignedOut>
        }
      />
    </Routes>
  )
}
