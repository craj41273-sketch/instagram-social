# Luma design system

Luma is an original, light-first visual language for a premium photo-sharing product: a near-white canvas, dark text, hairline separators, and one restrained indigo accent. Dark remains an opt-in theme. The prism mark, typography, and component vocabulary are original to Luma.

## Brand identity

- **Name:** Luma — light, luminance, and luminous frames.
- **Mark:** prism silhouette with a central point of light in a flat primary square.
- **Personality:** quiet, precise, warm, and confident. No novelty gradients, oversized headings, loud shadows, or looping motion in social surfaces.
- **Favicon / mark:** `app/icon.svg` and `components/shared/brand.tsx`.

## Color tokens

All colors are CSS custom properties in `app/globals.css` and are exposed as Tailwind utilities via `@theme inline`.

| Token | Purpose | Light (default) | Dark (opt-in) |
| --- | --- | --- | --- |
| `background` | App canvas | near-white | near-black violet |
| `foreground` | Primary text | near-black | off-white |
| `surface` / `surface-elevated` | Quiet content planes | soft white | charcoal |
| `card` / `card-foreground` | Cards and panels | white | slightly lighter |
| `popover` | Menus, dialogs, tooltips | white | elevated surface |
| `primary` / `primary-foreground` | Brand actions | restrained indigo | violet |
| `secondary` | Low-emphasis actions | mist | charcoal |
| `muted` / `muted-foreground` | Secondary surfaces/text | muted slate | muted charcoal |
| `accent` | Hover/selected state | indigo-tinted | violet-tinted |
| `destructive` | Errors, danger actions | deep red | soft red |
| `success` | Positive status | green | green |
| `warning` | Caution status | amber | amber |
| `border` / `input` | Subtle separation | light gray | translucent gray |
| `ring` | Keyboard focus | indigo | violet |
| `chart-1…5` | Data accents | indigo → rose | violet → rose |

Semantic extras: `bg-surface`, `bg-surface-elevated`, `text-success`, `bg-warning/12`, `text-destructive`, etc.

## Typography

- **Interface:** Geist (`--font-geist`) via `next/font/google`.
- **Display:** Instrument Serif (`--font-display-var`) for marketing headings and wordmark.
- **Social type:** compact Geist weights (`text-sm`, `text-xs`, `font-semibold`); large serif headings are reserved for landing pages and the design-system reference.
- **Tailwind tokens:** `font-sans`, `font-heading`, `text-display`, `text-headline`, `text-title`.
- **Scale:** display `3.25rem`, headline `2.25rem`, title `1.375rem`, plus Tailwind's default `xs`–`6xl` scale.

## Spacing

Semantic tokens in `@theme`: `--spacing-gutter` (`1.5rem`), `--spacing-card` (`1.25rem`), `--spacing-section` (`4rem`). Social surfaces use tighter `1`, `2`, `3`, `4`, `6`, `8` steps; marketing keeps the wider editorial rhythm.

## Radius

Token `--radius` is `0.75rem`. Prefer `rounded-md`/`rounded-lg` for controls and media; reserve `rounded-full` for avatars and selected-state indicators. Large `rounded-2xl`–`rounded-3xl` treatments are no longer the social default.

## Elevation

- `shadow-soft` — a 1px hairline lift; use sparingly.
- `shadow-lift` — dialogs and floating panels only.
- `shadow-glow` — a subtle primary focus ring, not a colored halo.

## Motion

- Global easing token `--ease-soft` (`cubic-bezier(0.22, 1, 0.36, 1)`).
- Social surfaces avoid looping motion. The landing page keeps a restrained `--animate-float` editorial effect.
- 150–500 ms transitions for hover, focus, dropdowns, dialogs, toasts, and image zoom.
- `prefers-reduced-motion: reduce` collapses animations and transitions globally.

## Responsive breakpoints

Tailwind defaults (`sm`, `md`, `lg`, `xl`, `2xl`) plus custom `3xl` (`96rem`) for ultra-wide screens. Layouts are mobile-first; the design system page includes a live breakpoint indicator.

## Components

| Component | File | Notes |
| --- | --- | --- |
| Button | `components/ui/button.tsx` | shadcn/ui primitive; sizes `xs`, `sm`, `default`, `lg`, `icon*` |
| PremiumButton | `components/ui/premium-button.tsx` | `gradient` is now a flat primary action; `soft`, `outline`, `ghost`, `danger` variants |
| IconButton | `components/ui/icon-button.tsx` | Required `label`, auto tooltip, `aria-label` |
| Input | `components/ui/input.tsx` | shadcn/ui; theme-aware focus ring |
| Textarea | `components/ui/textarea.tsx` | shadcn/ui |
| FormField | `components/shared/form-field.tsx` | Semantic label/hint/error wrapper; `hint` accepts text or a React node |
| Avatar system | `components/ui/avatar.tsx` | Image + initials fallback; used by UserPreview |
| Badge | `components/ui/badge.tsx` | shadcn/ui base |
| StatusBadge | `components/ui/status-badge.tsx` | `neutral`, `brand`, `success`, `warning`, `danger` |
| Card | `components/ui/card.tsx` | shadcn/ui; retained for settings/admin density, not the social feed |
| Dialog / Modal | `components/ui/dialog.tsx` | Radix focus trap + animation |
| Dropdown | `components/ui/dropdown-menu.tsx` | Radix keyboard navigation |
| Tooltip | `components/ui/tooltip.tsx` + `TooltipProvider` | Radix; icon buttons get one automatically |
| Tabs | `components/ui/tabs.tsx` | Radix |
| Skeleton | `components/ui/skeleton.tsx` + `components/shared/skeletons.tsx` | Lines, avatars, user previews, cards |
| Spinner | `components/ui/spinner.tsx` | Accessible `role="status"` |
| Toast | `components/ui/toast.tsx` | Radix provider + `useToast()` with tones |
| ImageContainer | `components/shared/image-container.tsx` | Ratios (`square`, `portrait`, `landscape`, `wide`, `fill`), `fit` (`cover`/`contain`), next/image, loading skeleton, fallback, `unoptimized` escape hatch |
| SensitiveSurface | `components/shared/sensitive-surface.tsx` | Blocks context menu/drag and disables selection for report evidence/private surfaces; cannot prevent OS screenshots |
| UserPreview | `components/shared/user-preview.tsx` | Avatar, name, handle, verified, presence |
| EmptyState | `components/shared/empty-state.tsx` | Icon, title, description, action |
| ErrorState | `components/shared/error-state.tsx` | `role="alert"`, title, description, action |
| SocialNav | `components/messaging/social-nav.tsx` | Mobile bottom bar + desktop sidebar; DB-derived unread/realtime badges |
| ThemeToggle | `components/shared/theme-toggle.tsx` | Toggles optional dark mode; light is default |

## Landing, auth, and social layers

Route groups give each surface its own shell without changing URLs:

- `app/(site)/layout.tsx` — marketing navigation + full footer for `/`, `/design-system`, and policy pages.
- `app/(auth)/layout.tsx` — focused `AuthShell` for login, signup, and recovery pages.
- `app/(social)/layout.tsx` — compact mobile header, safe-area fixed bottom nav, and desktop sidebar for feed, search, reels, profile, and messages.

### Landing components

| Component | File | Notes |
| --- | --- | --- |
| LandingNav | `components/landing/landing-nav.tsx` | Desktop links, accessible mobile disclosure, theme toggle, auth CTAs |
| HeroComposition | `components/landing/hero-composition.tsx` | Layered photo tiles, profile chip, float motion, primary/secondary CTAs |
| FeatureSection | `components/landing/feature-section.tsx` | Reusable alternating editorial row |
| Feature visuals | `components/landing/feature-visuals.tsx` | Static, decorative mock previews for share/discover/community/connect |
| SocialProof | `components/landing/social-proof.tsx` | Explicitly labelled illustrative profiles; no invented metrics |

### Auth components

| Component | File | Notes |
| --- | --- | --- |
| AuthShell | `components/auth/auth-shell.tsx` | Compact centered form column with a small header |
| AuthFormWrapper | `components/auth/auth-form-wrapper.tsx` | Shared heading and footer region; no oversized card |
| AuthAlert | `components/auth/auth-alert.tsx` | `error`, `warning`, `success`, `info` tones with live regions |
| AuthCheckbox | `components/auth/auth-checkbox.tsx` | Native checkbox with link-friendly label |
| PasswordInput | `components/auth/password-input.tsx` | Labeled show/hide toggle, `aria-pressed` state |
| PasswordStrength | `components/auth/password-strength.tsx` | Local score meter and checklist; never persisted |
| SubmitButton | `components/auth/submit-button.tsx` | Full-width primary action with loading state |
| AuthDivider | `components/auth/auth-divider.tsx` | Decorative separator |
| SocialLoginButton | `components/auth/social-login-button.tsx` | Disabled Google boundary retained for setup, not rendered in forms |
| Auth forms | `components/auth/forms/` | Zod-validated forms wired to real Supabase Auth server actions |

### Social components

| Component | File | Notes |
| --- | --- | --- |
| SocialNav | `components/messaging/social-nav.tsx` | Home, Search, Create, Reels, Profile; unread badges and realtime refresh preserved |
| PostCard | `components/posts/post-card.tsx` | Media-first post with divider separation, likes, comments, owner controls |
| StoriesTray | `components/stories/stories-tray.tsx` | Compact horizontal story strip from real data |
| ProfileHeader | `components/profile/profile-header.tsx` | Compact avatar, stats, actions, bio, and links |
| ProfileTabs | `components/profile/profile-tabs.tsx` | Posts, honest Reels empty tab, honest Tagged empty tab |
| ProfilePostsGrid | `components/profile/profile-posts-grid.tsx` | Tight three-column grid with empty state |
| InboxView | `components/messaging/inbox-view.tsx` | Border-list conversations plus local search |
| ConversationView | `components/messaging/conversation-view.tsx` | Bottom-anchored composer and scrollable message region |
| NotificationCenter | `components/notifications/notification-center.tsx` | Today / Yesterday / Earlier groups |
| Reels | `app/(social)/reels/page.tsx` | Honest empty destination; no invented video model |

All landing photography is centralized in `lib/media.ts` and currently points to stable Unsplash CDN IDs. Images are rendered unoptimized because the local arm64 runtime cannot load the native image optimizer; replace the URLs with owned assets when available.

## Usage rules

1. Use tokens (`bg-surface`, `text-muted-foreground`, `shadow-soft`) instead of raw colors.
2. Compose from the components above rather than duplicating utility strings.
3. Keep controls semantic: real `<button>`, `<label>`, `<input>`, and Radix primitives.
4. Prefer `PremiumButton` for primary moments; use `Button` for routine actions.
5. Add new primitives through `npx shadcn@latest add …`, then wrap them in `components/ui/` or `components/shared/` for app-specific variants.
6. Verify with `npm run check`, `npm run build`, and the `/design-system` page before shipping changes.
