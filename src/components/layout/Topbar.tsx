import { Menu, X } from "lucide-react";
import { useMemo, useState } from "react";
import { NavLink } from "react-router";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/builder", label: "Builder" },
  { to: "/templates", label: "Templates" },
];

function getNavItemClassName(isActive: boolean) {
  return [
    "inline-flex items-center justify-center border-[3px] border-black px-4 py-2",
    "text-xs font-black uppercase tracking-[0.14em] transition-transform",
    isActive
      ? "bg-black !text-white shadow-[3px_3px_0_0_#000]"
      : "bg-white !text-black hover:-translate-y-[1px] shadow-[4px_4px_0_0_#000]",
  ].join(" ");
}

export function TopBar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const mobileMenuLabel = useMemo(
    () => (isMobileMenuOpen ? "Close navigation" : "Open navigation"),
    [isMobileMenuOpen],
  );

  return (
    <header className="sticky top-0 z-50 border-b-4 border-black bg-(--color-panel)">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-6">
        <NavLink
          to="/"
          className="inline-flex min-w-0 flex-col border-4 border-black bg-(--color-accent) px-4 py-3 shadow-[6px_6px_0_0_#000] transition-transform hover:-translate-y-px"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <span className="text-[11px] font-black uppercase tracking-[0.22em]">
            Resume Builder
          </span>
          <span className="text-xl font-black uppercase leading-none tracking-tight sm:text-2xl">
            ROLE//READY
          </span>
        </NavLink>

        <nav className="hidden items-center gap-3 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => getNavItemClassName(isActive)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          aria-label={mobileMenuLabel}
          aria-expanded={isMobileMenuOpen}
          onClick={() => setIsMobileMenuOpen((current) => !current)}
          className="inline-flex h-12 w-12 items-center justify-center border-4 border-black bg-white shadow-[4px_4px_0_0_#000] transition-transform hover:-translate-y-px lg:hidden"
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {isMobileMenuOpen ? (
        <div className="border-t-4 border-black bg-(--color-panel) px-4 py-4 md:px-6 lg:hidden">
          <nav className="grid gap-3 sm:grid-cols-3">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setIsMobileMenuOpen(false)}
                className={({ isActive }) => getNavItemClassName(isActive)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
