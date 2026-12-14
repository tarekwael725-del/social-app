import { Link } from "react-router-dom";
import { LogoMark } from "../ui/Logo";

export default function AuthHeading({ title, subtitle }) {
  return (
    <div className="mb-8">
      <Link to="/login" aria-label="Social App" className="mb-6 inline-block lg:hidden">
        <LogoMark className="size-11" />
      </Link>
      <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
      {subtitle && <p className="mt-2 text-sm text-muted">{subtitle}</p>}
    </div>
  );
}
