import { LoadingState } from "@/components/common/states";
export default function Loading() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <LoadingState framed />
    </div>
  );
}
