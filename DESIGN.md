# Design Brief

## Direction
MinuteMaster — Professional productivity tool for structured meeting notes with dual-pane live preview and export capabilities.

## Tone
Minimalist modern business UI inspired by Linear and Vercel: clean, spacious, information-focused with precise indigo accents for interactive elements.

## Differentiation
A4 letterhead-format live preview paired with organized form input creates immediate visual feedback and eliminates guesswork about final document layout.

## Color Palette

| Token             | OKLCH           | Role                                |
|:------------------|:----------------|:------------------------------------|
| background        | 0.99 0.004 260  | Page base (off-white, cool)         |
| card              | 1.0 0.0 0       | Content surfaces (pure white)       |
| foreground        | 0.16 0.02 260   | Primary text (dark slate)           |
| muted             | 0.92 0.008 260  | Secondary backgrounds               |
| muted-foreground  | 0.52 0.01 260   | Secondary text                      |
| primary           | 0.48 0.2 265    | CTAs, focus states (business indigo)|
| secondary         | 0.95 0.008 260  | Subtle dividers, badges             |
| accent            | 0.48 0.2 265    | Highlights, active states (indigo)  |
| border            | 0.88 0.008 260  | Dividers, input borders             |
| destructive       | 0.55 0.22 25    | Delete/warning actions              |

## Typography

- Display: Plus Jakarta Sans — Headlines, section titles (bold, 600-700 weight)
- Body: Plus Jakarta Sans — All text (regular 400, small 0.875rem, base 1rem)
- Mono: JetBrains Mono — Code snippets (if needed)
- Scale: h1 `text-4xl font-bold`, h2 `text-lg font-semibold`, label `text-xs font-semibold uppercase tracking-wider`, body `text-sm`

## Elevation & Depth

Subtle surface layering: white cards on off-white background with soft borders and minimal shadows. Header elevated with bottom border. Footer pinned with top border. No decorative gradients or glows.

## Structural Zones

| Zone                | Background          | Border                  | Notes                                  |
|:-------------------|:-------------------|:------------------------|:---------------------------------------|
| Header/Nav         | card (white)        | border-b (slate 880)    | Sticky, contains logo and export buttons |
| Top Ad Banner       | muted/30            | border-b               | 960×200px ad section                   |
| Main Content       | background (cream)  | —                       | Dual-pane: editor left, preview right   |
| Left Editor Pane   | card (white)        | border-r (slate 880)    | Form inputs, action item list          |
| Right Preview Pane | background (cream)  | —                       | A4 letterhead, scrollable              |
| Bottom Ad Banner   | muted/30            | border-t               | 960×200px ad section                   |
| Footer             | card (white)        | border-t (slate 880)    | Pinned, links and copyright            |

## Spacing & Rhythm

Section gaps: 32px between major blocks. Input field density: 24px vertical spacing, 16px horizontal. Card padding: 32px (header/footer), 24px (content). Preview document: 48px padding simulating margins.

## Component Patterns

- **Buttons**: Rounded 8px, primary indigo with white text, secondary slate with indigo text. Hover: +5% lightness on primary.
- **Cards**: Rounded 8px, white background, subtle 0.5px border, 2px top border for accent items (blue).
- **Badges**: Rounded 12px, small font, muted background with slate text.
- **Inputs**: Rounded 8px, border only (no background), focus ring indigo, placeholder muted-foreground.
- **Action Item Rows**: Light grey background, left indigo border accent (4px), flex layout with task/owner fields.

## Motion

- **Entrance**: Form labels fade in on load (200ms). Preview updates instantly as user types (no delay).
- **Hover**: Button hover darkens primary by 8%. Form inputs show focus ring (indigo, 2px).
- **Decorative**: None; motion reserved for functional feedback only.

## Constraints

- No gradients, textures, or decorative animations
- Maximum 2 accent colors (indigo + destructive red)
- Inputs use border-only design (no filled backgrounds)
- Dual-pane locks at 1024px+ breakpoint; stacks on mobile
- A4 preview maintains fixed aspect ratio to prevent layout surprises

## Signature Detail

A4 letterhead-format live preview with professional indigo border accent at top — instantly communicates that the final PDF will look polished and complete, reducing user anxiety about formatting.
