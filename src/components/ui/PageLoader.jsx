import Spinner from "./Spinner";

export default function PageLoader() {
  return (
    <div role="status" className="grid min-h-[50vh] place-items-center">
      <Spinner className="size-8 text-accent" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
