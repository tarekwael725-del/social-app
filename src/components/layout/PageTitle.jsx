export default function PageTitle({ title, description }) {
  return (
    <div className="mb-5 hidden lg:block">
      <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
      {description && <p className="mt-1 text-sm text-muted">{description}</p>}
    </div>
  );
}
