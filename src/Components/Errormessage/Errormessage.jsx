import { Alert } from "@heroui/react";

export default function ErrorMessage({ error }) {
  if (!error) return null;

  return (
    <Alert
      role="alert"
      status="danger"
      className="bg-red-50 rounded-2xl mt-3">
      <Alert.Indicator />
      <Alert.Content>
        <Alert.Title>{error.message}</Alert.Title>
      </Alert.Content>
    </Alert>
  );
}