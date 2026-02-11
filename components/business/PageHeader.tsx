import { Button } from "@/components/ui/button";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { MoreHorizontalIcon } from "lucide-react";

interface ActionItem {
  label: string;
  onClick: () => void;
}

interface PageHeaderProps {
  title: string;
  description: string;
  showImagePlaceholder?: boolean;
  actions?: ActionItem[];
}

export default function PageHeader({ 
  title, 
  description, 
  showImagePlaceholder = true, 
  actions = []
}: PageHeaderProps) {
  return (
    <div className="py-2 my-2 rounded-lg flex items-center justify-between">
      <div className="flex flex-col">      
        <h1 className="text-3xl font-bold mb-2">{title}</h1>
        <p className="text-muted-foreground">{description}</p>
      </div>
      {actions.length > 0 && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="ghost" 
              size="icon"
              className="shrink-0"
            >
              <MoreHorizontalIcon className="h-5 w-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {actions.map((action, index) => (
              <DropdownMenuItem key={index} onClick={action.onClick}>
                {action.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </div>
  );
}
