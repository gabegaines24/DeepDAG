# HDRP DAG Visualization Dashboard

Real-time DAG visualization dashboard for the HDRP research engine, built with Next.js 14, TypeScript, and React Flow.

## Status: Step 2 Complete ✅

**Step 1: Project Initialization** ✅
- ✅ Next.js 14 with App Router
- ✅ TypeScript with strict mode
- ✅ Tailwind CSS configured
- ✅ Basic project structure created

**Step 2: shadcn/ui Setup** ✅
- ✅ shadcn/ui configuration (components.json)
- ✅ Tailwind config with shadcn/ui theme variables
- ✅ CSS variables for dark mode support
- ✅ Utility function (cn) for class merging
- ✅ Core UI components: Button, Card, Badge, Skeleton

## Next Steps

This is a multi-step implementation. Current status:

1. ✅ **Step 1**: Initialize Next.js project structure
2. ✅ **Step 2**: Setup shadcn/ui with default theme
3. ⏳ **Step 3**: Create TypeScript type definitions
4. ⏳ **Step 4**: Build log parser service
5. ⏳ **Step 5**: Create API route for logs
6. ⏳ **Step 6**: Implement DAG visualization component
7. ⏳ **Step 7**: Create UI components (status cards, timeline, panels)
8. ⏳ **Step 8**: Build main dashboard page
9. ⏳ **Step 9**: Add real-time updates
10. ⏳ **Step 10**: Polish and documentation

## Installation

```bash
cd HDRP/dashboard-next
npm install
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the dashboard.

## Project Structure

```
dashboard-next/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   └── api/          # API routes (to be created)
├── components/       # React components (to be created)
├── lib/             # Utilities and types (to be created)
└── package.json
```
