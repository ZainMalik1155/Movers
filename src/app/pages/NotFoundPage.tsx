import { Link } from "react-router-dom";
import { Home } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="min-h-[80vh] grid place-items-center px-6 pt-24">
      <div className="text-center">
        <p className="font-display text-[8rem] leading-none text-primary">404</p>
        <h1 className="mt-2 font-display text-3xl">This box ended up in the wrong room.</h1>
        <p className="mt-3 text-muted-foreground">Let's get you back home.</p>
        <Link to="/" className="mt-6 inline-flex items-center gap-2 rounded-full bg-hero text-white px-5 py-3 font-semibold">
          <Home className="h-4 w-4" /> Back to home
        </Link>
      </div>
    </div>
  );
}
