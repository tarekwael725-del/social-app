import { RotateCw, WifiOff } from "lucide-react";
import { getErrorMessage } from "../../lib/errors";
import Button from "./Button";
import EmptyState from "./EmptyState";

export default function ErrorState({ error, onRetry }) {
  return (
    <EmptyState
      icon={WifiOff}
      title="Something went wrong"
      description={getErrorMessage(error)}
      action={
        onRetry && (
          <Button variant="secondary" onClick={() => onRetry()}>
            <RotateCw className="size-4" /> Try again
          </Button>
        )
      }
    />
  );
}
