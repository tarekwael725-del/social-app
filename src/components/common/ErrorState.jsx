import { getErrorMessage } from "../../lib/errors";

export default function ErrorState({ error, onRetry }) {
  return (
    <div className="max-w-md mx-auto px-4 py-16 text-center">
      <p role="alert" className="text-sm text-red-600">
        {getErrorMessage(error)}
      </p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 px-4 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-sm font-semibold transition"
        >
          Try again
        </button>
      )}
    </div>
  );
}
