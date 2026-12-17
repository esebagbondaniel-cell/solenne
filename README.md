# SOLENNE — The Urban Sanctuary (website, stage 7.1)

## Run it
Needs Node.js 20.19+ or 22.12+ (check with `node -v`).

    npm install
    npm run dev

Open the address it prints (usually http://localhost:5173).

Controls: drag to orbit, scroll to zoom, right-drag to pan.
Buttons: Exterior, Top-down, Courtyard, Roof, Room names, Evening.

## Design assumptions (for your review)
- Units are metres. +X east, +Z south (street). The terrace and living rooms are on the north side.
- Plot 42 x 42 m. House 28 x 23 m, single storey. Courtyard 12 x 10 m.
- Gross house area 524 m² (to wall lines); about 485 m² net of walls.
  Terrace, courtyard and parking are not counted.
- Floor level 0.45 m above ground; courtyard paving 0.30 m.
- Wall height 3.4 m; living pavilion 4.1 m.
- Roof 0.3 m thick, 0.8 m outer overhang, 0.6 m into the courtyard.
- Walls: 0.30 m exterior, 0.15 m interior.
- Door openings are shown as gaps; no door leaves except the entrance.
- West wing: bedrooms. North: living, dining, kitchen. East: family lounge and service.
  South: arrival.
- Parking: 7 x 6.5 m, two cars.

This is a concept blockout, not a construction drawing: no structural sizing,
drainage, or building-code checks have been done. The north/south orientation
and climate response (sun, rain, ventilation) are not yet designed for a
particular city.

## Stage 5 detailing
- Room layout, courtyard, pool and footprint are the same as stage 4.
- Added outside the wall line: stone panels and frames (up to 16 cm), window
  surrounds (26 cm), oak screens (43 cm), and entrance blades (up to 2.5 m).
- Textures are painted in code; reflections use a painted sky, not the live scene.
- Lamps are glowing shapes and painted light patches. Only the evening view adds
  two real lamps.

## Stage 6: cinematic tour
- The page opens in the tour. Scroll, press Next/Previous, use the chapter list or the arrow keys.
- Camera positions and all text: `src/story/journey.ts`. Roof lift and door timing: `src/story/path.ts`.
- "Explore freely" gives the manual viewer (all earlier buttons); "Back to the page" returns to the same place on the page.
- A roof change made during the tour lasts for that stop only; your own roof setting is untouched.
- With reduced motion on, scrolling is off and chapters change with Next/Previous.

## Stage 6.1: camera clearance
- The master-suite leg and its exit now centre on the doorways instead of brushing the jambs.
  Checked by casting rays across the camera view along the whole path (desktop, tablet, phone).

## Stage 7: the homepage
- One page: cinematic story (sticky 3D stage in a tall scroll wrapper), then editorial sections
  06 Philosophy, 07 Architecture (interactive plan), 08 Spaces, 09 Materials, 10 Urban setting,
  11 Specifications, 12 Enquiry, and the footer.
- There is a single canvas. After the final aerial chapter the stage scrolls away and the page scrolls normally.
- Font: Inter, loaded from Google Fonts in `index.html`.
- Images are in `public/images/` (rendered from the 3D model, WebP).
- Room notes, space and material text: `src/content/site.ts`.

### Enquiry form
The form posts to FormSubmit (`https://formsubmit.co/ajax/esebagbondaniel@gmail.com`) and the message arrives by email.
FormSubmit asks the address owner to confirm once: send a first enquiry from the live site, then click the activation link
in the email it sends. Until then the form will report that the message could not be sent. To change the address,
edit `ENDPOINT` in `src/components/sections/EnquirySection.tsx`.

## Stage 7.1: visual refinement
- Palette (in `src/index.css`): white, charcoal #171816, graphite, coffee #493328, espresso #30221C, orange #C77A45, bronze, stone, sand.
- Headings use `.display` with an `<em>` accent word in orange. Grain, atmosphere and button styles are CSS classes in `index.css`
  (`grain`, `atmos-dark`, `atmos-coffee`, `surface-porcelain`, `btn btn-dark|orange|light|glass`).
- Floor plan: `src/components/plan/` draws walls, glazing, doors, furniture and landscaping from `plan.ts`, `dimensions.ts`
  and `furnitureData.ts`. Door swings and toilets/showers are indicative; the model does not contain them.
- Smooth scrolling: Lenis (`src/utils/scroller.ts`), mouse and trackpad only, synced to GSAP's ticker and ScrollTrigger.
  Touch devices and reduced-motion users keep native scrolling.

## Where to change things
- `src/config/dimensions.ts` — sizes and heights
- `src/config/materials.ts` — colours, finishes, day and evening lighting
- `src/config/plan.ts` — rooms, walls and openings

Note: walls, rooms and furniture positions in `plan.ts` and `furnitureData.ts`
are typed as coordinates, so changing the house or courtyard size also means
updating them.


## Stage 7.2 notes

- `src/components/ui/LiquidGlass.tsx` makes the glass surfaces (header, Spaces cards, story card). On desktop Chromium it refracts the backdrop through an SVG displacement filter. Elsewhere, and on phones, it falls back to a plain blur.
- If you are updating from Stage 7.1, delete `.env.example`; it is no longer used.
- Social icons in the footer are not linked yet. Add an `href` to each entry in `SOCIAL` in `SiteFooter.tsx`.
