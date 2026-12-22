import { FileText } from "lucide-react";
import Link from "next/link";

export default function Page() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center gap-y-3 text-lg font-medium">
      <h1 className="flex items-center justify-center gap-x-2 text-blue-600">
        <FileText />
        <span className="text-blue-600">Google</span>
        <span className="text-red-500"> Docs</span>
      </h1>

      <h4>
        Please click{" "}
        <Link href={"/documents/123"} className="text-blue-500 underline">
          here
        </Link>{" "}
        on below link to go to doc. id 123
      </h4>
    </div>
  );
}
