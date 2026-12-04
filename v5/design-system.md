# IMSA Connect v5 design system

Every value in `src/app.css` comes from this file. Change it here first.

## Color (OKLCH, 60/30/10)
| Token | Value | Use |
|---|---|---|
| --bg | oklch(98.9% .004 95) | Page, warm paper. No pure white. |
| --surface | oklch(99.6% .002 95) | Cards, sheets, inputs |
| --ink | oklch(22% .045 275) | Text, selected tabs, active states. No pure black. |
| --soft / --faint | oklch(45%/55% ...) | Secondary text, both pass 4.5:1 on --bg |
| --line / --line-strong | ink at 10% / 18% alpha | Hairlines and input borders |
| --accent | oklch(54% .23 268) | One primary action per screen only |
| --notify | oklch(62% .21 25) | Unread counts, likes, day labels |
| --success | oklch(58% .15 152) | Sign-up confirmed, toasts |

Gradients interpolate `in oklch`. Shadows tint with ink, never gray.

## Type
Bricolage Grotesque 400 to 800. Sizes: 12, 13, 14, 15 (body), 16, 22, 28, poster 40 to 56. Headlines use `text-wrap:balance`; numbers use tabular figures.

## Space and radius
Space: 4, 8, 12, 16, 20, 24, 32, 40. Radius: 10, 14, 20, pill. Nested radius = outer minus padding.

## Motion
| Tier | Duration | Easing |
|---|---|---|
| Press | 120ms, scale .97 | ease-out |
| Enter | 200ms | ease-out, 30ms stagger |
| Exit | 160ms (20% shorter) | ease-out |
| Move | 280ms | ease-in-out |

Only transform, opacity, and filter animate. Only the element the user just touched animates (heart blur-in with ring, sign-up check and success pulse, vote count tick). Modals grow from the button that opened them at scale .95. `prefers-reduced-motion` turns all of it off.

## Touch
Hit areas 44px or more. Hover styles only on hover-capable devices. Heights use dvh.
