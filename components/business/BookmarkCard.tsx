import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";

interface BookmarkCardProps {
  title: string;
  description: string;
  url: string;
  favicon?: string;
}

export function BookmarkCard({ title, description, url, favicon }: BookmarkCardProps) {
  const faviconUrl = favicon || `https://www.google.com/s2/favicons?domain=${url}&sz=64`;

  return (
    <Card className="flex flex-col hover:shadow-lg transition-shadow cursor-pointer group hover:bg-card shadow-none border-border">
      <CardContent className="p-3 flex-1">
        <div className="flex gap-3 items-center">
          <img
            src={faviconUrl}
            alt=""
            className="w-8 h-8 shrink-0 rounded-md"
          />
          <div className="flex-1 min-w-0">
            <CardTitle className="text-base font-semibold line-clamp-1 group-hover:text-primary transition-colors">
              {title}
            </CardTitle>
            <CardDescription className="line-clamp-2 mt-1 text-xs">
              {description}
            </CardDescription>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
