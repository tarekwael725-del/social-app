import { Link } from "react-router-dom";
import Logo from "../common/Logo";

export default function AuthCard({ subtitle, children, footerText, footerLinkText, footerLinkTo }) {
  return (
    <div className="min-h-[calc(100vh-7.5rem)] flex justify-center items-center bg-gray-50 px-4 py-10">
      <div className="w-full max-w-sm flex flex-col gap-3">
        <div className="bg-white border border-gray-300 px-8 py-10 rounded-md">
          <h1 className="text-center mb-2">
            <Logo className="text-4xl" />
          </h1>
          {subtitle && <p className="text-center text-sm text-gray-500 mb-6">{subtitle}</p>}
          {children}
        </div>
        <p className="bg-white border border-gray-300 rounded-md py-5 text-center text-sm">
          {footerText}{" "}
          <Link to={footerLinkTo} className="text-[#0095f6] font-semibold hover:underline">
            {footerLinkText}
          </Link>
        </p>
      </div>
    </div>
  );
}
