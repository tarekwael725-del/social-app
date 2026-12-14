import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";

dayjs.extend(relativeTime);

export function fromNow(date) {
  return date ? dayjs(date).fromNow() : "";
}

export default dayjs;
