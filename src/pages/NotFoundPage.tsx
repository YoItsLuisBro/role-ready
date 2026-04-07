import { Link } from "react-router";

import { BrutalButton } from "../components/ui/BrutalButton";

export function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="max-w-xl border-4 border-black bg-white p-8 text-center shadow-[10px_10px_0_0_#000]">
        <p className="text-xs font-black uppercase tracking-[0.2em]">404</p>
        <h1 className="mt-3 text-4xl font-black uppercase tracking-tight">
          Page Not Found
        </h1>
        <p className="mt-4 text-sm leading-7">
          This route does not exist yet. Let’s get you back to ROLE//READY.
        </p>

        <div className="mt-6">
          <Link to="/">
            <BrutalButton>Go Home</BrutalButton>
          </Link>
        </div>
      </div>
    </div>
  );
}
