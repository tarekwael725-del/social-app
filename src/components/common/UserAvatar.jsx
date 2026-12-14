const SIZES = {
  sm: "w-8 h-8 text-xs",
  md: "w-9 h-9 text-sm",
  lg: "w-28 h-28 sm:w-36 sm:h-36 text-4xl",
};

export default function UserAvatar({ user, size = "md", ring = false }) {
  const sizeClass = SIZES[size] ?? SIZES.md;
  const initial = user?.name?.trim()?.[0]?.toUpperCase() ?? "?";

  const avatar = user?.photo ? (
    <img
      src={user.photo}
      alt={user?.name ? `${user.name}'s profile photo` : "Profile photo"}
      className={`${sizeClass} rounded-full object-cover bg-gray-100 ${ring ? "border-2 border-white" : ""}`}
    />
  ) : (
    <span
      aria-hidden="true"
      className={`${sizeClass} rounded-full bg-gray-200 text-gray-600 font-semibold flex items-center justify-center ${ring ? "border-2 border-white" : ""}`}
    >
      {initial}
    </span>
  );

  if (!ring) return avatar;

  return (
    <span className="inline-flex p-0.5 rounded-full bg-linear-to-tr from-yellow-400 via-pink-500 to-purple-600">
      {avatar}
    </span>
  );
}
