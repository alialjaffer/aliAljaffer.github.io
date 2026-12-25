import ArsenalCannonIcon from "./ArsenalCannonIcon";

export default function RandomArsenalIcon() {
  return (
    <span className="flex h-11 w-16 shrink-0 items-center justify-end">
      <ArsenalCannonIcon
        className="h-7 w-auto text-complement"
        aria-hidden={true}
      />
    </span>
  );
}
