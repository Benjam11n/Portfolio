# Animation Guidelines

Motion should guide attention or confirm interaction without delaying access to
content.

## Tools

- CSS for simple state transitions.
- `useScrollReveal` for scroll-triggered entrances.
- GSAP through `useGSAP` for other timelines and pointer effects. Scope
  selectors to the component so cleanup is automatic.
- `@/lib/constants/animation` for durations, easing, and stagger. Durations are
  in milliseconds; divide by 1000 for GSAP.

## Rules

- Animate transforms and opacity.
- Keep transitions around 300–800 ms and automatic sequences under two seconds.
- Reserve continuous animation for effects that clearly earn it, and pause it
  when hidden or off-screen.

## Reduced and skipped motion

Every animation needs a path that shows its final state immediately:

- `useShouldReduceMotion` covers the reduced-motion preference, data saver, and
  lower-powered devices.
- `useAnimationSkipContext` is toggled by Escape.
- `useShouldSkipEntranceAnimation` adds late mounts to the Escape toggle. Use it
  for entrances, passing the result to `useScrollReveal` as `skipAnimations`.

The background dither is a deliberate exception: lower-powered devices and data
saver get a cheaper version instead of a static one. Only the reduced-motion
preference stops it.
