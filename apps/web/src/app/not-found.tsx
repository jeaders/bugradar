import Link from "next/link";
import { Home, Search } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="text-6xl font-bold text-primary mb-4">404</div>
          <h1 className="text-2xl font-bold text-slate-100 mb-2">Page Not Found</h1>
          <p className="text-slate-400 mb-8">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn btn-primary">
              <Home className="h-4 w-4" />
              Go Home
            </Link>
            <Link href="/programs" className="btn btn-secondary">
              <Search className="h-4 w-4" />
              Browse Programs
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
