# Design Guidelines: USDT Trading Platform

## Design Approach
**Reference-Based Approach** inspired by modern crypto trading platforms (Binance, Coinbase, Crypto.com) with emphasis on trust, clarity, and efficiency. Dark-first design with professional aesthetics suitable for financial transactions.

## Core Design Elements

### A. Color Palette

**Dark Mode (Primary)**
- Background Primary: 220 15% 8%
- Background Secondary: 220 15% 12%
- Background Elevated: 220 15% 16%
- Border/Divider: 220 10% 25%

**Accent Colors**
- Primary Brand: 142 76% 45% (Professional green for positive actions, buy/deposit)
- Secondary: 4 90% 58% (Alert red for sell/withdraw actions)
- Info: 217 91% 60% (Blue for informational elements)
- Warning: 38 92% 50% (Amber for pending/processing states)

**Text**
- Primary Text: 0 0% 98%
- Secondary Text: 0 0% 70%
- Muted Text: 0 0% 50%

### B. Typography

**Font Family**
- Primary: 'Inter' from Google Fonts (clean, professional, excellent for numbers)
- Fallback: system-ui, -apple-system, sans-serif

**Type Scale**
- Display/Hero: text-4xl font-bold (Balance displays, main metrics)
- Heading 1: text-2xl font-semibold (Page titles)
- Heading 2: text-xl font-semibold (Section headers)
- Body Large: text-base font-medium (Important numbers, rates)
- Body: text-sm (Standard content)
- Caption: text-xs (Timestamps, helper text)

**Number Treatment**
- All monetary values: font-mono for better readability
- Large amounts: font-bold with green/red color coding for gains/losses
- Decimal precision: Always show 2 decimals for INR, appropriate decimals for crypto

### C. Layout System

**Spacing Primitives**
Use Tailwind units: 2, 4, 6, 8, 12, 16, 20, 24 for consistency
- Component padding: p-4 to p-6
- Section spacing: space-y-6 to space-y-8
- Card gaps: gap-4
- Icon spacing: mr-2 or ml-2

**Grid System**
- Mobile: Single column, full width
- Desktop: Max container width of max-w-7xl, centered with mx-auto
- Cards: grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4

### D. Component Library

**Navigation**
- Bottom Navigation Bar: Fixed bottom with 5 equal-width items, icons + labels, active state with primary brand color
- Top Header: Sticky with back button (conditional), page title (centered), and action buttons (right)
- Background blur on navigation bars for depth

**Cards**
- Elevated cards: bg-[background-elevated] with rounded-xl and subtle border
- Padding: p-6 for content cards
- Hover state: subtle scale transform or border color change
- Shadow: Use subtle shadow-lg for elevation

**Buttons**
- Primary CTA: bg-primary-brand text-white rounded-lg px-6 py-3 font-medium
- Secondary: outline variant with border-2 and transparent background
- Danger: bg-secondary (red) for sell/withdraw actions
- Disabled state: opacity-50 cursor-not-allowed

**Form Inputs**
- Dark background: bg-[background-secondary]
- Border: border border-[border-color] rounded-lg
- Focus state: ring-2 ring-primary-brand
- Padding: px-4 py-3
- Labels: text-sm font-medium mb-2 block

**Data Display**
- Balance/Wallet: Large text-3xl or text-4xl with font-bold, mono font
- Rates: Display in cards with clear labeling, percentage changes in color-coded pills
- Transaction Feed: List with alternating subtle backgrounds, left border accent for status
- Status Badges: Rounded-full px-3 py-1 text-xs with status colors (green=completed, amber=processing, red=failed)

**Modals & Overlays**
- Backdrop: backdrop-blur-sm bg-black/50
- Modal container: bg-[background-elevated] rounded-2xl max-w-md mx-4
- MPIN Input: 6 individual boxes with text-center, monospace font, text-2xl

**Animations**
- Background: Subtle gradient animation or moving mesh pattern
- Transitions: transition-all duration-200 for smooth interactions
- Loading states: Animated skeleton screens with shimmer effect
- Number changes: Smooth counting animation for balance updates

### E. Page-Specific Guidelines

**Home Dashboard**
- Hero section with large wallet balance display (no image needed, data-focused)
- Quick action buttons (Deposit/Withdraw) as prominent cards with icons
- Market price cards in grid showing live rates with 24h change indicators
- Minimal decoration, focus on readability

**Trade Page**
- Clear step-by-step flow with visual progress indicator
- Large fund type selection cards with radio buttons
- Amount input with large, readable text
- Risk analysis as expandable section with info icon
- Confirmation modal with MPIN entry

**Profile**
- Avatar/icon at top with username
- Sliding transaction feed with auto-scroll
- Management menu as list items with chevron indicators
- Clear separation between public info and gated features

**AI Chat**
- Message bubbles: user (right, primary color), AI (left, secondary background)
- Input fixed at bottom with send button
- Timestamps for messages
- Typing indicator animation

### Images
- **No hero images required** - this is a data-focused trading platform
- Use icons extensively: cryptocurrency icons, transaction type icons, status icons
- Avatar placeholders for user profile (letter-based or default icon)
- Empty states: Use illustrations for empty order history or no payment methods

**Icon Library**: Heroicons for consistency