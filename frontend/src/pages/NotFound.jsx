import { Link } from "react-router-dom";
 
export default function NotFound() {
  return (
    <div className="text-center py-20 animate-fade-in-up">
      <p className="font-display text-8xl font-bold bg-gradient-brand bg-clip-text text-transparent mb-4">404</p>
      <h1 className="font-display text-3xl font-bold mb-2">Page not found</h1>
      <p className="text-ink-500 mb-8">The page you're looking for doesn't exist.</p>
      <Link to="/" className="btn-primary">← Back home</Link>
    </div>
  );
}
