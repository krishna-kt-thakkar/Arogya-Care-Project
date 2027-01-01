---
name: arogya-care-quality
description: Design, product-honesty and testing standards for the Arogya Care web app. Use for any development, redesign, review, testing or maintenance work in this repository.
---

# Arogya Care quality standards

Source: owner's handover notes. Nothing here has been checked against the repository yet. Verify before relying on it, and update this file when the code says otherwise.

## Stack
React, TypeScript, Vite, Firebase Auth and Firestore, Three.js, React Three Fiber, Drei, GSAP with ScrollTrigger, Lenis. Installed versions win over skill examples. Do not upgrade or add dependencies without a clear need.

## Colour tokens
Define these once; no scattered hex values. No teal, jade, violet or orange leftovers. Balance: about 60% light, 30% dark, 10% accent.

| Token | Hex |
|---|---|
| burgundy (primary) | #7D1F2D |
| burgundy-deep | #5C1420 |
| red (supporting) | #B83A46 |
| ivory (background) | #F7F4F1 |
| surface-2 | #EFE8E4 |
| white | #FFFFFF |
| near-black | #171316 |
| surface-dark | #241C20 |
| text | #241E20 |
| text-muted | #71666A |

### Dark theme contrast
These approved colours fail 4.5:1 for normal text on dark surfaces: #7D1F2D on #171316 (1.85), #B83A46 on #241C20 (2.96), #71666A on #241C20 (3.02).
Proposed dark-theme text tokens (need owner approval): muted #B5A8AC, accent text #E8858F.

## Typography and spacing
One font family; inspect existing font assets first. Spacing: 8, 16, 24, 32, 48, 64px.

## Hero heart
The original approved red anatomical heart stays in the landing hero, with its proportions and appearance, and a natural heartbeat. Never replace it. It has no preview button or viewer.

## 3D assets
Check that each file exists before claiming it. Never pass off a substitute as an approved asset.
Heart and lungs are reported as HuBMAP / Human Reference Atlas, CC BY 4.0. Verify licence files and keep attribution.

| Feature model | Motion |
|---|---|
| Heart | heartbeat |
| Lungs | breathing |
| Brain | subtle neural activity |
| Blood cells, blood bag | gentle flow |
| Water | restrained ripples |
| Medicines, BMI | subtle movement |
| Exercise | exercise motion |
| Sleep | slow breathing |
| Menstrual cycle | cycle progression |
| Reports | selected report rises on "Show in folder" |
| Calendar | focus selected date; arrow keys and Escape |
| Healthcare globe | rotate to selected hospital, pin stays accurate |
| Hospital, emergency kit | restrained motion, component highlight |
| Habit tracker, achievements | progress and medal highlight |
| AI assistant, mood companion | calm activity indicator |
| Smartwatch, privacy shield | screen activity, protective motion |

## Shared viewer
Drag, zoom, pause, speed, camera reset, close/back, keyboard and touch. Text explains the product feature, not the anatomy.

## Motion, accessibility, performance
Motion must show state or purpose; no constant spinning or random particles. Respect prefers-reduced-motion. Clean up ScrollTrigger instances and Three.js resources. Lazy-load models and provide a no-WebGL fallback. Visible focus, labels, semantic structure; test large desktop, laptop, tablet, small and narrow mobile.

## Product limits
- Appointments may be a diary only, not online booking.
- Bluetooth: compatible heart-rate sensors only; no claimed sleep or step sync.
- Step estimates may only work while the page is active.
- AI features need configured API access.
- Report OCR values need user verification.
- Nearby hospitals need location permission and external map services.
- Firebase features need a real configuration to be verified.

## Honesty and security
No fake readings, fake API responses or simulated login success. Label demo data. Never commit secrets. Do not claim a push, deploy or passing test that did not happen.

## Evidence
Report each feature as: implemented, visually verified, functionally verified, or blocked (say why). A successful build is not a browser test.
