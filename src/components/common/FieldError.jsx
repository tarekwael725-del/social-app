export default function FieldError({ id, error }) {
  if (!error?.message) return null;

  return (
    <p id={id} role="alert" className="mt-1 text-xs text-red-600">
      {error.message}
    </p>
  );
}
