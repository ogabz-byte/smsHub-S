import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="mt-32 text-center">
      <h1 className="text-5xl font-bold">404</h1>
      <p className="mt-2">This page doesn't exist.</p>
      <Link to="/" className="mt-4 inline-block text-indigo-600">Go home</Link>
    </div>
  );
}