# MagicLayout

A Next.js 16 project with TypeScript, Tailwind CSS, and shadcn/ui components.

## Features

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui + Radix UI
- **Form**: React Hook Form + Zod validation
- **Notifications**: Sonner
- **Icons**: Lucide React
- **Database**: Prisma (configured but not used)
- **Auth**: NextAuth (configured but not used)
- **Code Quality**: ESLint + Prettier
- **Deployment**: Docker ready

## Tech Stack

### Core
- Next.js 16.1.6
- React 18.3.1
- TypeScript 5.9.3

### UI Components
- Button
- Card
- Input, Textarea
- Select, Checkbox, Switch
- Table, Tabs
- Dialog, Sheet
- Dropdown Menu, Navigation Menu
- Tooltip, Popover
- Skeleton, Separator
- Aspect Ratio
- Pagination
- Label, Form

### Utilities
- React Hook Form
- Zod (schema validation)
- Sonner (toast notifications)
- Tailwind Merge, Class Variance Authority

## Project Structure

```
app/
├── components/          # Component showcase pages
│   ├── aspect-ratio/
│   ├── button/
│   ├── card/
│   ├── checkbox/
│   ├── dialog/
│   ├── dropdown-menu/
│   ├── input/
│   ├── navigation-menu/
│   ├── pagination/
│   ├── select/
│   ├── sheet/
│   ├── skeleton/
│   ├── switch/
│   ├── table/
│   ├── tabs/
│   ├── textarea/
│   └── tooltip/
├── demo/                # Demo pages
│   ├── bookmark-card/   # Bookmark card showcase
│   ├── components-demo/ # Components demo
│   ├── form/            # Form with validation
│   └── table/           # Table demo
├── error-test/          # Error page trigger
├── setting/             # Settings page
├── dashboard/           # Dashboard page
├── error.tsx            # Global error page
├── loading.tsx          # Global loading state
├── not-found.tsx        # 404 page
├── layout.tsx           # Root layout
├── page.tsx             # Homepage
└── globals.css          # Global styles

components/
├── business/            # Business components
│   ├── BookmarkCard.tsx
│   └── PageHeader.tsx
├── layout/              # Layout components
│   ├── AppHeader.tsx
│   └── AppSidebar.tsx
└── ui/                  # UI components (shadcn)
    ├── aspect-ratio.tsx
    ├── avatar.tsx
    ├── badge.tsx
    ├── breadcrumb.tsx
    ├── button.tsx
    ├── card.tsx
    ├── checkbox.tsx
    ├── dialog.tsx
    ├── dropdown-menu.tsx
    ├── empty.tsx
    ├── form.tsx
    ├── input.tsx
    ├── label.tsx
    ├── navigation-menu.tsx
    ├── pagination.tsx
    ├── scroll-area.tsx
    ├── select.tsx
    ├── separator.tsx
    ├── sheet.tsx
    ├── sidebar.tsx
    ├── skeleton.tsx
    ├── switch.tsx
    ├── table.tsx
    ├── tabs.tsx
    ├── textarea.tsx
    ├── tooltip.tsx
    └── ...

lib/
└── utils.ts             # Utility functions

public/                 # Static assets
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or pnpm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Environment Variables

Create a `.env.local` file in the root directory:

```env
# Database (optional)
DATABASE_URL="postgresql://user:password@localhost:5432/dbname"

# NextAuth (optional)
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"
```

## Features Overview

### Layout System

- **Sidebar**: Collapsible navigation with nested menus
- **Header**: With breadcrumb and actions
- **Responsive**: Mobile-first design

### Form Handling

- React Hook Form for form state management
- Zod for schema validation
- Built-in error messages and validation

### Notifications

- Sonner toast notifications
- Support for success, error, warning, and info variants
- Gesture-based dismiss (swipe up/down)

### Error Handling

- Custom 404 page
- Global error boundary
- Loading states with skeleton screens

## Demo Pages

| Page | Path | Description |
|------|------|-------------|
| Homepage | `/` | Flip clock and toast demos |
| Dashboard | `/dashboard` | Dashboard layout |
| Demo | `/demo` | Empty state demo |
| Table | `/demo/table` | Data table with fixed columns |
| Form | `/demo/form` | Product form with validation |
| Bookmark Card | `/demo/bookmark-card` | Responsive card grid |
| Components Demo | `/demo/components-demo` | Various component examples |
| Settings | `/setting` | Settings page with tabs |
| Components | `/components/*` | Individual component showcases |

## Testing Error Pages

- **404 Page**: Visit `/this-page-does-not-exist`
- **Error Page**: Visit `/error-test`
- **Loading State**: Visit `/demo/table` (shows loading for 2 seconds)

## Code Quality

```bash
# Run ESLint
npm run lint

# Build check
npm run build
```

## Docker Deployment

The project includes a `Dockerfile` for containerized deployment.

```bash
# Build Docker image
docker build -t magiclayout .

# Run container
docker run -p 3000:3000 magiclayout
```

## Customization

### Theme

Edit `app/globals.css` to customize colors and fonts.

### Adding New Components

1. Install component via shadcn CLI:
```bash
npx shadcn@latest add [component-name]
```

2. Create a showcase page in `app/components/`

3. Add menu item in `components/layout/AppSidebar.tsx`

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
