import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";

export default function Page() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center gap-y-3 text-lg font-medium">
      <h1 className="flex items-center justify-center gap-x-2 text-blue-600">
        <FileText />
        <span className="text-green-600">Project</span>{" "}
        <span className="text-blue-600">Google Docs</span>{" "}
        <span className="text-red-600">Clone</span>
      </h1>

      <Button>Button</Button>
    </div>
  );
}
