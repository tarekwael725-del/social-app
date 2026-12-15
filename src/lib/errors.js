import { STRONG_PASSWORD_MESSAGE } from "./validation";

// The API forwards raw validation errors such as:
//   "password" with value "1234" fails to match the required pattern: /.../
// They are unreadable and echo what the user typed (even passwords), so rewrite them.
const RAW_VALIDATION_ERROR = /^"(\w+)" (with value|is|must|length|fails)/;

function readableMessage(message) {
  const field = message.match(RAW_VALIDATION_ERROR)?.[1];
  if (!field) return message;
  if (/password/i.test(field)) return STRONG_PASSWORD_MESSAGE;
  return `Please check the ${field} field and try again.`;
}

export function getErrorMessage(error, fallback = "Something went wrong. Please try again.") {
  const message = error?.response?.data?.message || error?.message;
  return message ? readableMessage(message) : fallback;
}

/** True when the server answered with a 4xx, i.e. the request itself was rejected. */
export function isClientError(error) {
  const status = error?.response?.status;
  return status >= 400 && status < 500;
}
