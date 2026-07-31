// Minimal replacement for missing pages
import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center px-4">
      <h1 className="text-4xl font-serif text-primary mb-4">404</h1>
      <p className="text-lg text-muted-foreground mb-8">This page could not be found.</p>
      <Link href="/" className="bg-primary text-white px-6 py-3 font-bold uppercase tracking-widest text-sm hover:bg-primary/90 transition-colors">
        Return Home
      </Link>
    </div>
  );
}
