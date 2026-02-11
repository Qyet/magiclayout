import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";

export default function AppHeader() {
  return (
    <header className="h-16 flex items-center border-b justify-between px-2 shrink-0">
      <div className="flex items-center p-2">
        <SidebarTrigger />
        <span className="font-semibold ml-2">MagicLayout</span>
      </div>
      <div className="flex items-center space-x-4 p-2">
        <Button variant="outline">Sign In</Button>
        <Button variant="default">Sign Up</Button>
      </div>
    </header>
  );
}