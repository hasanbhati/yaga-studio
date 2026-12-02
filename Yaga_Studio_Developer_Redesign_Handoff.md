# Yaga Studio — Developer redesign handoff

Prepared: 21 October 2026. Recommendations for the next design iteration; this is not an implementation report or client approval of new copy.

## 1. Direction and evidence

Build a personal, photography-led website for Anna Dziubiak's facial massage studio in Lubin. The experience should convey time, attentive touch, self-acceptance, and a connection to nature. A visitor must quickly understand what the studio offers, who will welcome them, what a visit costs, and how to enquire.

Reviewed inputs:

- The 84-second screen recording uploaded on 21 October 2026, sampled throughout, with closer inspection of the hero, map, service list, selector, breathing interaction, founder section, gallery, FAQ, drawer, and contact form.
- The Polish Yaga Studio business and website brief, v1.1 dated 18 October 2026, and the English reference brief.
- All 15 supplied JPGs, including the original treatment-room photography and the forest composition `_FOT2766b.jpg`.

Limits: the recording shows a desktop walkthrough. It does not establish mobile behaviour, measured contrast, loading performance, keyboard accessibility, source-code quality, form delivery, or actual booking completion. Those require testing in the next build. All timings below are approximate positions within the recording.

## 2. Findings from the recording

| Before / observation | After / developer action | Reason / acceptance criterion |
| --- | --- | --- |
| Around 68s: a headline and buttons sit beside a large rotating metallic medallion with orbiting fragments. The logo competes with the offer. | Replace this hero with an immersive forest scene containing authentic treatment photography. Retain the existing approved logo as a static header asset. Remove medallion interaction and fragments. | The first screen communicates Anna, facial massage, Lubin, and a useful next step. |
| Around 4–16s and 72–84s: a rotating outline of a face, large markers, anatomy labels, and method recommendations dominate a major section. | Remove the 3D map from the next release. Replace it with a short, plain-language explanation of individual care, supported by a real photograph. | The site communicates care without asking visitors to manipulate an anatomical interface or infer treatment suitability. |
| Around 32–36s: a questionnaire promises the best method from two short answers and includes symptom-based choices. | Remove the recommendation logic. Provide “Nie wiem, który masaż wybrać” in the enquiry form and a route to speak with Anna. | The website does not present unapproved automated treatment selection. |
| Around 40–44s: a wireframe breathing sphere and timed instructions occupy a large section. | Remove this from the main navigation and homepage. For this release, let the ambient forest carry the calming experience. | No extra interactive task between understanding the offer and contacting the studio. |
| Around 44–52s: a placeholder founder portrait and generic studio imagery are used. | Replace the portrait and all supposed studio/treatment photos with the supplied approved originals. | Every image representing the practitioner, client care, or premises has a verified source and accurate caption. |
| Around 20s, 28s, 36s, and 48s: calls to action open a drawer with a service and a combined name/phone field; its button says “Przejdź do kontaktu.” A larger form appears later. | Remove the preliminary drawer. Route all enquiries to a single contact form, carrying the selected service. | No repeated data entry or redundant preliminary form. |
| Around 56s: FAQ answers add specific oils, an assumed visit sequence, and pain/preparation guidance. | Treat these answers as unverified drafts. Replace them with Anna-approved answers before publication. | No process or suitability advice is inferred from the price or service name. |
| Around 60s: the contact section says the exact address in central Lubin is confirmed when booking and uses “diagnoza tkanek.” | Remove both assumptions. Keep address/contact placeholders in staging until real details arrive; use ordinary wording about discussing needs. | Missing business information is not turned into a fictional policy or qualification. |
| Throughout: closely related dark-green backgrounds, low-visibility secondary copy, repeated panels, and large gaps make the page feel uniform. | Introduce readable warm surfaces, stronger type hierarchy, fewer containers, photographic sections, and more deliberate spacing. | Adjacent sections have distinct purposes and remain readable without hovering. |

## 3. Page structure: five pages, with related material grouped

| Page / route | Include | Keep off this page |
| --- | --- | --- |
| Home `/` | Forest hero; a brief personal introduction; a compact overview of all five services and the common price/duration; a real studio/photo moment; one short statement of philosophy; a contact invitation. | Full biography, all FAQ answers, long treatment explanations, 3D map, selector quiz, breathing tool. |
| Masaże i cennik `/masaze-i-cennik` | All five treatments; a clear comparison/list; approved explanation of each method; 90 min / 230 zł per treatment; relevant authentic photos; “not sure” help; direct links to the enquiry form. | Separate thin pages for every treatment, invented packages, symptom-to-treatment diagnosis, unapproved outcome claims. |
| O mnie i studio `/o-mnie` | Anna's actual portrait; concise first-person story; philosophy; genuine studio photography; verified training details when supplied. | A full corporate career timeline, unverified credentials, the forest montage presented as the actual room. |
| Pierwsza wizyta `/pierwsza-wizyta` | Owner-approved visit sequence, preparation, what the 90 minutes includes, practical questions, suitability information, payment and cancellation information once confirmed. | Invented procedural advice or promises. In staging, mark unanswered sections clearly for content review. |
| Kontakt `/kontakt` | One enquiry form, confirmed telephone/email/address, directions and arrival information when known; a clear explanation of how an enquiry becomes a confirmed appointment. | A second booking drawer or unsupported instant availability. |

Desktop header: existing static logo links to Home, then “Masaże i cennik”, “O mnie i studio”, “Pierwsza wizyta”, “Kontakt”, and a single visually distinct “Zapytaj o termin” button. Four navigation links plus the button are sufficient. The contact link goes to the page top; the button may go directly to its form.

Use a normal mobile menu with the same destinations. Show the active page. Open real routes, preserve browser Back behaviour, support direct page URLs, and use ordinary anchors for service subsections such as `/masaze-i-cennik#kobido`. Add footer-only policy pages as needed by the actual site features; they are not part of the main marketing navigation.

Do not create separate pages for Filozofia, Mapa 3D, Konsultacja, Oddech, each quote, or the photo gallery. Philosophy belongs with Anna; FAQ belongs with the first visit; service-choice help belongs with the offer and contact flow.

## 4. Hero: one specific art direction

Replace the current split layout and spinning logo with a single immersive scene based on the supplied forest image. Preserve the image's recognisable tall trunks, golden light, soft mist, and foreground ferns. Give the type a deliberate dark, quiet area and preserve Anna's hands and the client as the human focus.

The strongest composition is an art-directed, layered version: forest behind the whole hero, authentic practitioner/client imagery across the lower-right portion, and a reserved text area toward the upper-left. Keep the people and treatment bed at plausible proportions and grounded in the scene. Do not settle for a rectangular photo card floating over an unrelated stock forest. Recompose from approved source layers if the current flattened photo cannot accommodate the text.

Proposed Polish copy, subject to Anna's editorial review:

**Eyebrow:** MASAŻ TWARZY · LUBIN  
**H1:** Tu możesz odetchnąć.  
**Supporting text:** Autorskie studio Anny Dziubiak. Masaż twarzy i uważna troska, w rytmie Twoich potrzeb.  
**Primary action:** Zapytaj o termin  
**Secondary link:** Poznaj masaże  
**Practical line:** 90 minut · 230 zł  
**Brand phrase:** Z natury do piękna

Use the brand phrase as a small supporting signature, rather than repeating it at the same visual level as the headline. Keep service and location visible even though the main headline is emotional. Do not make an anatomical demo the secondary action.

Layout requirements:

- Approximately 80–90% of the initial desktop viewport, with a sensible minimum height; the next section should be discoverable. Do not force an oversized empty full-screen panel on short laptop displays.
- Editorial serif for the heading, a readable sans serif for body and controls. First check whether the existing font pair can achieve this; a replacement is not mandatory. Any chosen font must include Polish characters.
- Suggested heading range: 64–92 px desktop and 40–52 px mobile; tune to fit real content. Keep line length short and the heading to roughly two lines.
- Keep navigation, text, price, and buttons steady while the scenery moves. Render useful text immediately; do not hide the main message while waiting for an intro animation.
- Use a directional dark gradient that protects the copy without crushing the whole image into black. Avoid placing white text over the sunlit opening.
- Prepare a separate mobile crop/composition. Do not rely on a centered desktop `object-fit: cover` crop that cuts off faces or hands. On narrow screens, the scene can occupy the upper portion and the copy sit directly below on a continuous deep-green surface if this protects both readability and the people.

The supplied forest image appears to be a stylised composition of the treatment scene and a forest. Its origin has not been verified. Use it as an expressive brand setting, not evidence of an outdoor treatment location. Show a genuine room photograph immediately below or within the next homepage section so the physical studio is clear.

## 5. Forest background and motion specification

Make the forest the shared environmental backdrop across the site, not a repeated picture inside cards. It should be prominent in the homepage hero, visible around shorter page introductions and outer margins, and subdued behind content surfaces. Keep long service explanations, FAQs, and forms on warm ivory or opaque deep-green surfaces. Visitors should be able to read without visually filtering foliage.

Preferred implementation for the next build: a small layered 2.5D scene using a responsive forest image, a few masked foliage layers, and pre-rendered transparent mist textures. Keep tree trunks and the people still. Let fine canopy/fern details move almost imperceptibly and let fog travel slowly between foreground and background layers. Avoid WebGL/Three.js for this version unless inspection of the actual project establishes a real need.

A flattened JPG cannot produce independent leaf and branch movement by itself. Request the original layered artwork or forest source from the creator if available. Otherwise, prepare accurate masks from the approved image and limit movement to what those masks can support. A slow zoom of the entire photo does not satisfy the moving-leaves requirement.

Suggested starting values for visual review, not measured properties of the current site:

| Layer / interaction | Starting behaviour | Constraint |
| --- | --- | --- |
| Forest base | Still | No perpetual camera drift or zoom. |
| Small canopy/fern masks | About 0.15–0.35 degrees of rotation over 9–14 seconds, alternating softly | Pin the movement to stems; no wobbling trunks, people, hands, or treatment bed. Reduce or remove if mask seams show. |
| Background mist | Roughly 1–3% horizontal drift over 30–45 seconds | Low opacity, seamless repeat; avoid obvious reset or uniform white overlays. |
| Foreground mist | Slower, different drift/phase from background mist | Keep the client's face, Anna's hands, and the text clear. |
| Ambient light | Fixed warm light | Skip pulsing brightness in the first version. |
| Optional secondary content reveal | A small opacity/translation reveal around 350–450 ms, once | Secondary marketing content only; essential copy must work without animation or JavaScript. |
| Buttons and links | Roughly 120–180 ms feedback/colour transition | No magnetic cursor or bouncy buttons. |
| Mobile menu | Roughly 200–250 ms | No delay before interaction; preserve proper focus and dismissal. |

For predetermined environmental motion, use CSS transforms and opacity on the layers. Pre-render texture softness; avoid animating large blur filters. Extend existing motion tokens instead of adding a second motion system. Retain the project's current animation library only where it adds something beyond simple CSS.

Provide a visible, accessible “Wstrzymaj animację” / “Wznów animację” control for continuous ambient motion and remember the user's choice during navigation. Start with a still scene for `prefers-reduced-motion`. Pause work when the hero is out of view or the page is hidden. Keep the static forest background available on other pages while animation is paused. On constrained mobile connections/devices, prefer the still forest and at most one lightweight mist layer. Do not download a heavy animation merely to display its poster.

The requested calm should come primarily from the scene, typography, and spacing. Do not autoplay sound. Defer audio from this iteration; it adds another control and media asset without solving the main UI problems.

## 6. Supplied image placement

| Asset | Recommended role | Treatment / limitation |
| --- | --- | --- |
| `_FOT2766b.jpg` | Forest hero/environment reference | Appears composited. Keep it distinct from documentation of the real premises. Obtain original layers if possible. |
| `_FOT2766.jpg` | Genuine room overview and source for the treatment scene | Use on O mnie i studio and in a compact homepage studio section. Preserve the actual room. |
| `_FOT2839.jpg` | Founder introduction / O mnie | Strong eye contact; it is still an in-treatment photo. Crop carefully so hands/client are not awkwardly cut. A dedicated owner-approved portrait would be a later improvement, not a reason to retain a placeholder. |
| `_FOT2880.jpg` | Close view of attentive touch; first-visit/offer introduction | Preserve face and hand detail; do not put type over the face. |
| `_FOT2809.jpg`, `_FOT2816.jpg`, `_FOT2910.jpg` | Supporting treatment photography | Select a few, rather than showing near-duplicates. Confirm which service is actually pictured before assigning a treatment label. |
| `_FOT3232.jpg` | Wide photographic break or offer detail | Useful horizontal composition with hands and client visible. |
| `_FOT3072.jpg`, `_FOT3023.jpg`, `_FOT2998.jpg`, `_FOT2952.jpg` | Small secondary gallery on O mnie i studio | Select by composition and consistent grade, not to fill every section. |
| `_FOT3334.jpg` | Possible service image showing tools in use | Ask Anna to identify the technique; do not infer the service from appearance. |
| `_FOT3035.jpg` | Optional single monochrome editorial detail | Avoid mixing it randomly among warm-colour photographs. |
| `_FOT3398 kopia1.jpg` | Optional atmospheric campaign image | Appears strongly stylised. Too dark for the main trust/portrait role; not a substitute for real room documentation. |

Choose roughly 6–8 distinct photographs across the site. Use a consistent, gentle warm grade while preserving natural skin tones, the room's real colours, and texture. Do not recolour the studio to imitate the forest. Avoid heavy filters, fabricated before-and-after imagery, AI replacement faces, stock rooms, and unrelated lotus imagery. Keep required attribution for any third-party asset that remains in use; remove a credit only when its asset is removed and the applicable licence permits it.

Use responsive image sizes, explicit aspect ratios/dimensions, and art-directed focal points. Load the hero poster promptly and lazy-load below-fold photographs. Alt text should explain the useful content; decorative forest/mist layers should not add repetitive screen-reader announcements. Use only photographs approved for public use by the relevant people/rights holders.

## 7. Content corrections: required before visual polish is considered finished

The confirmed offer is exactly five services, each **230 zł / 90 minutes**: Kobido, Korugi, Zoga Face, facial acupuncture, and transbuccal massage. Do not add standalone face yoga, packages, discounts, extra fees, or a separate consultation service without confirmation.

| Current wording/behaviour visible in the recording | Action |
| --- | --- |
| Transbuccal copy promises permanent removal of the effects of bruxism. | Remove this promise. Ask Anna for approved, accurate service wording; do not replace it with another unsupported treatment claim. |
| Kobido copy states collagen stimulation, and other descriptions make detailed mechanism/outcome claims. | Review against Anna-approved descriptions and supporting material. The brief does not supply these detailed descriptions. |
| Acupuncture copy promises specific regenerative, nervous-system, and chronic-tension effects. | Remove unsupported specificity pending content review. |
| “Diagnoza tkanek”, detailed anatomical recommendations, and quiz-based “best” selection. | Use plain wording about discussing needs and choosing an approach with Anna. Do not imply a qualification or diagnosis not supplied. |
| A detailed 90-minute sequence, organic oils, makeup removal, dietary preparation, and pain expectations appear in FAQ. | Obtain the actual procedure and practitioner-approved answers. Duration alone does not establish any of these details. |
| Address presented as central Lubin and available after reservation. | Replace staging copy with a clearly marked address placeholder until the actual address/publication policy is confirmed. |
| Treatment names hidden behind the broad term “rytuały.” | Use “Masaże i cennik” for navigation and explicit service names in the offer; poetic wording can remain in supporting copy. |

Keep the public voice warm and personal: “W moim studio…”, “Zapraszam Cię…”, and “Porozmawiajmy…”. Avoid invented superlatives, experience statistics, certification badges, testimonials, and time-limited offers. The service is open to women and men of any nationality; do not make all copy female-only. Polish is the planned site language. Do not imply that Anna conducts visits in English until confirmed.

Use Anna's actual story in two or three short parts: what she learned about people in her previous career; what drew her to caring for the face; and the kind of space she wants to create. Keep banking in proportion. Her present approach and the visitor's experience should be easier to find than a long biography.

## 8. Homepage sequence and component changes

1. **Forest hero:** service/location, proposed headline, Anna, price/time, two clear destinations.
2. **A short personal welcome:** authentic photo plus about 60–90 words. Link to O mnie i studio. This can carry one short excerpt of the mission rather than three abstract value cards.
3. **Offer overview:** all five service names and the common price/time in a compact list. Link to the full offer. Do not feature only three services in a way that hides the rest.
4. **The real studio:** one strong room photo and one treatment detail; a brief practical introduction. This anchors the forest imagery in the physical place.
5. **A calm contact invitation:** “Nie wiesz, od czego zacząć? Porozmawiajmy.” Link to the single contact form, with no automated recommendation.
6. **Useful footer:** logo, main pages, confirmed contact/location, and relevant policy links. Keep credits accurate and unobtrusive.

The home page can have sections; the change requested is to move full-length content into purposeful pages. Do not turn the homepage into a blank index or reproduce the entire original one-page site on each route.

Component rules:

- Use an editorial layout with open sections, restrained rules, and a few considered image placements. Avoid putting every sentence in a card.
- Keep the same button hierarchy across pages: one solid primary enquiry action, quieter secondary text/outline links.
- Keep the five-service comparison readable without expanding everything. Longer descriptions may use accessible disclosure controls, but names, price, and duration stay visible.
- Build FAQ as clearly labelled, keyboard-usable accordions on Pierwsza wizyta. Do not split questions and answers into distant columns on small screens.
- Show small galleries as a deliberate grid, without an autoplay carousel. A lightbox is optional only if it improves photo inspection and has proper focus/dismissal behaviour.
- Avoid scroll hijacking, pinned storytelling sequences, cursor-following objects, count-up metrics, floating gold shards, and repeated word-by-word headline reveals.

## 9. Visual system

Proposed starting palette, not an existing client-approved brand specification:

| Role | Suggested starting colour |
| --- | --- |
| Deep forest / primary dark surface | `#13251D` |
| Warm ivory / readable light surface | `#F5F0E8` |
| Muted sage / supporting surface | `#A4AD98` |
| Dusty rose / restrained accent inspired by linens | `#C5AAA7` |
| Warm brass / small accent and selected controls | `#C7A36D` |

Validate the actual foreground/background pairs rather than assuming all palette combinations are readable. Restrict brass and muted colours in small body text. Use opaque, stable surfaces behind reading and forms instead of stacking translucent glass panels over moving foliage.

Suggested layout values: a content width around 1120–1200 px, comfortable text measure around 55–70 characters, body type 16–18 px, and generous line height. Start desktop section padding around 80–112 px and mobile around 40–64 px; adjust per section purpose. Remove the very large empty bands visible in the recording. Use a consistent modest radius and restrained borders; do not add ornamental curves to every component.

Check Polish glyphs in real headings and inputs: “ł, ą, ć, ę, ń, ó, ś, ź, ż” and “Ł, Ą, Ś, Ż”. Keep all key information legible at 200% zoom and on narrow screens.

## 10. One enquiry flow

Until a real booking system and availability process are confirmed, use **“Zapytaj o termin”** as the primary CTA. This accurately describes an enquiry. Do not promise an instantly confirmed reservation or a response within an invented number of hours.

Service link example: `/kontakt?zabieg=kobido#formularz`. Preserve the selected treatment. Offer “Nie wiem — proszę o pomoc w wyborze” as an option. Selecting a method does not itself confirm suitability.

Recommended form:

- Name.
- Preferred contact method and its corresponding phone/email field; one working contact channel is sufficient unless the actual process requires more.
- Service selection, including the not-sure option.
- Preferred day/time, optional and clearly a preference rather than available inventory.
- Short message, optional, without prompts to submit diagnoses or detailed health history.

Do not combine name and telephone into a single field. Use persistent labels, appropriate input types/autocomplete, clear field errors, a visible submitting state, protection against duplicate submissions, and a preserved form when a network error occurs. Report success only after actual server acceptance. Proposed confirmation meaning: the enquiry was received; the appointment still needs confirmation. Final wording and the contact process require Anna's review.

Confirm where messages are delivered, what happens if delivery fails, and who responds. Do not ship a form that only displays a success animation. Do not use placeholder `tel:`/`mailto:` values or a fabricated map pin. Keep missing details visible to the team in staging, not disguised as genuine operational information.

## 11. Build order and review gates

**P0 — factual and journey corrections**

1. Inventory current sections, assets, and existing components. Check the actual stack before adding dependencies.
2. Remove unverified claims, recommendations, supposed credentials, address policy, and process details.
3. Replace placeholder person/studio images with approved originals.
4. Establish the five real page routes and one enquiry destination.

**P1 — visual direction**

5. Build the static homepage hero at desktop and mobile widths using the real assets. Set the crop, type hierarchy, gradient, and calls to action before adding motion.
6. Build the offer and contact pages in the same visual system. These prove readability and practical use away from the immersive hero.
7. Present these concrete screens to the project owner/client for visual/content review. This is a normal project review milestone; it is not a reason to leave the requested recommendations unfinished.

**P2 — atmosphere and completion**

8. Prepare accurate scene masks; add restrained foliage/mist motion, pause controls, and reduced-motion/static variants.
9. Complete O mnie i studio and Pierwsza wizyta with verified content; resolve address, contacts, service descriptions, and real visit process before publishing.
10. Verify actual form delivery, keyboard use, mobile layout, and performance. Only then prepare a production release.

## 12. Acceptance checklist for the developer

- A first-time visitor can identify facial massage, Lubin, Anna, 230 zł / 90 min, and the enquiry action within the first screen.
- The five main pages have distinct URLs and refresh directly; Back, active navigation, selected-service links, and mobile menu work.
- There is no repeating drawer-to-form journey or loss of selected service/contact details.
- All representations of the founder, premises, and treatments use approved authentic assets. The forest composition is clearly an artistic environment in context.
- The forest remains recognisable; motion changes foliage/mist only and never distorts people. No visible seams, resets, clipped layers, or unreadable text.
- The user can pause ambient motion; reduced-motion starts with a still scene. Content is available without decorative animation.
- Check widths around 360, 390, 768, 1024, and 1440 px, plus short laptop heights, landscape orientation, and 200% zoom. No horizontal overflow or cropped buttons/faces.
- Check keyboard navigation, visible focus, labelled form errors, menu dismissal, and touch targets of roughly 44–48 px. If any modal/lightbox remains, verify focus handling and Escape.
- Verify real contrast with the final images and overlays. The recording alone is not sufficient to certify accessibility.
- Check Safari/iPhone, Chrome/Android, and a slower mobile connection on actual devices where possible. Avoid downloading all 15 full-size photos or the original screen recording.
- Suggested media budget: roughly 300–500 KB for the main responsive hero poster, with additional layer assets kept small and deferred when appropriate. This is a project budget to test, not a universal standard.
- Measure performance after the actual build. Use the Core Web Vitals targets of LCP ≤ 2.5 s, INP ≤ 200 ms, and CLS ≤ 0.1; field assessment uses the 75th percentile, while prelaunch lab checks are diagnostic rather than proof of a field pass.
- Test a successful enquiry, invalid inputs, a delivery/network failure, duplicate submit, service preselection, and the truthful confirmation state. Do not send test enquiries to the live owner without agreeing on a test route.
- Anna reviews all treatment descriptions, suitability/preparation content, visit timing, business contact details, booking policy, and any qualification statements before publication.

## 13. Reference guidance

- Client facts: Yaga Studio Polish brief v1.1 and English reference brief, dated 18 October 2026. The supplied brief does not establish a fixed palette, final website copy, detailed treatment descriptions, appointment stages, or booking method.
- Design/motion guidance: Emil Kowalski, [Design Engineering](https://github.com/emilkowalski/skills/tree/main/skills/emil-design-eng) and [Building Animations](https://github.com/emilkowalski/skills/tree/main/skills/animate). Applied as guidance; the specific visual direction and scene values here are project recommendations.
- Continuous-motion control: [W3C, Understanding Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html).
- Performance targets: [Google, Web Vitals](https://web.dev/articles/vitals).

No website source files were changed, no live form was submitted, and no mobile or performance pass is claimed by this review.
