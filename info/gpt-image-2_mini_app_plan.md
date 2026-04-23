# GPT-Image-2 Prompt Builder Mini-App Plan

## Goal
Build a lightweight mini-app that interviews a user, gathers brand and creative context, and outputs a high-quality final prompt for **GPT-Image-2 / GPT Image workflows** to generate a new image or edit existing creative assets.

The app should help a user move from a vague brief like _“make me an on-brand ad image”_ to a structured, production-ready prompt with clear constraints, art direction, photography style, composition notes, copy requirements, and asset specs.

---

## Why this app should exist
Official OpenAI image guidance emphasizes that GPT Image models respond well to **detailed instructions**, support **image inputs for high-fidelity edits**, and benefit from **iterative editing** when preserving consistency matters. The current image-generation tool docs also note that the tool can **automatically optimize text inputs**, which means the app should focus on collecting the **right information**, not just producing a longer paragraph. citeturn701904search0turn701904search3turn701904search6turn701904search8

That makes the app’s core job:
1. collect the right inputs,
2. separate **hard constraints** from **soft preferences**,
3. choose the right generation path,
4. output a clear final prompt and optional API-ready structured payload.

---

## Product definition

### Working title
**Prompt Director for GPT-Image-2**

### Core user outcome
A marketer, designer, founder, or creative strategist can answer a guided interview and receive:
- a polished final generation prompt,
- an edit prompt variant,
- a concise “preserve/change” version for iterative edits,
- optional JSON-style structured output for app or API use,
- a checklist of missing inputs when the brief is incomplete.

### Primary use cases
- Brand ad creative
- Social media graphics
- Product hero images
- Lifestyle/product photography concepts
- Campaign key visuals
- Ecommerce imagery
- Creative variations for A/B testing
- Image edits based on an existing reference or asset

---

## Product principles

### 1) Capture constraints before style
The app should first identify what **must not change**:
- brand colors,
- logo treatment,
- product shape,
- packaging,
- legal/copy constraints,
- aspect ratio,
- background requirements,
- campaign objective.

### 2) Separate generation from editing
OpenAI’s image docs distinguish between generation and edit workflows, with edit flows supporting one or more input images and high input fidelity. The app should ask early whether the user wants:
- **generate from scratch**,
- **edit an existing asset**, or
- **use references for style/consistency**. citeturn701904search0turn701904search1turn701904search4turn701904search8

### 3) Prefer structured prompting over giant prose blobs
The final prompt generator should compile information into clear sections rather than a single unstructured paragraph.

### 4) Treat brand consistency as an explicit system
Consistency should come from:
- reference assets,
- a reusable brand profile,
- explicit “preserve” instructions,
- repeated product/subject descriptors,
- controlled variation fields.

### 5) Support iterative creative work
The app should output not just one prompt, but also:
- a first-pass generation prompt,
- a revision prompt,
- a variation prompt,
- a short edit directive for turn 2+.

---

## Recommended app scope for v1

### In scope
- Guided interview flow
- Prompt assembly engine
- Brand profile capture
- Art-direction and photography-style selectors
- Mode selection: generate vs edit
- Output: prompt + edit prompt + variation prompt
- Copy-sensitive warnings and text-handling guidance
- Export as Markdown and JSON

### Out of scope for v1
- Full DAM / asset library
- Team collaboration
- Approval workflows
- Direct image generation inside the app
- Auto-brand extraction from large brand guideline PDFs
- Fine-tuned per-brand scoring

---

## User journey

### Step 1: Choose the job
The user selects one:
- Generate a new image
- Edit an existing image
- Create a campaign asset set
- Produce multiple prompt variants

### Step 2: Interview for context
The app asks guided questions in stages.

### Step 3: Detect missing essentials
If key information is missing, the app asks follow-ups.

### Step 4: Build structured creative brief
The app converts answers into a normalized brief.

### Step 5: Generate outputs
The app returns:
- final prompt,
- concise prompt,
- edit prompt,
- variation prompts,
- structured JSON object,
- “what to attach as references” note.

---

## Interview architecture

### Section A: Objective
Collect:
- What are you trying to make?
- What is the business goal?
- Where will this asset be used?
- Who is the audience?
- What should the viewer feel or do?

**Why:** output should reflect usage context, not just aesthetics.

### Section B: Brand context
Collect:
- Brand name
- Brand personality
- Visual codes to preserve
- Approved colors
- Typography or text style expectations
- Logo use rules
- Any “never do this” brand rules

**Stored output:** `brand_profile`

### Section C: Subject and content
Collect:
- Main subject
- Product / person / scene
- Key details that must appear
- Details that must not appear
- Required props or environment
- Composition focus

**Stored output:** `subject_spec`

### Section D: Art direction
Collect:
- Visual style
- Mood
- Composition
- Camera distance
- Framing
- Lighting direction
- Background treatment
- Set design notes

**Stored output:** `art_direction`

### Section E: Photography / rendering style
Collect:
- Photography vs illustration vs 3D
- Commercial studio / editorial / documentary / luxury / UGC / cinematic
- Lens feel
- Depth of field
- Texture realism
- Color grading
- Finish (clean, glossy, matte, grainy, filmic, etc.)

**Stored output:** `image_style`

### Section F: Copy and text requirements
Collect:
- Exact on-image text
- CTA
- Headline/subheadline
- Whether text must be verbatim
- Safe area for text overlay

**Important:** text rendering in generated images can still be imperfect, so the app should distinguish between:
- **text should be generated in-image**, and
- **leave negative space for later design overlay**. OpenAI’s image docs note limitations around precise text rendering and highly controlled layout, so the app should recommend overlay workflows for important marketing copy. citeturn701904search0turn701904search5

### Section G: Technical output requirements
Collect:
- Aspect ratio
- Resolution target
- Transparent or opaque background
- File type preference
- Number of variants
- Channel (Meta ad, landing page hero, email, ecommerce PDP, poster, etc.)

Current image API docs also document output-related controls such as background behavior and image formats for GPT Image models, so this should map cleanly into a later API layer. citeturn701904search9turn701904search0

### Section H: Reference assets
Collect:
- Do you have a product packshot?
- Do you have brand moodboards?
- Do you have style references?
- Do you want to preserve identity from an input image?

For edit/reference flows, the docs support multiple image inputs for GPT Image models, with up to 16 images in edit workflows. citeturn701904search4turn701904search8

---

## Data model

```json
{
  "job_type": "generate | edit | campaign_set | variations",
  "objective": {
    "asset_type": "",
    "business_goal": "",
    "channel": "",
    "audience": "",
    "desired_response": ""
  },
  "brand_profile": {
    "brand_name": "",
    "personality": [],
    "must_keep": [],
    "avoid": [],
    "colors": [],
    "logo_rules": ""
  },
  "subject_spec": {
    "primary_subject": "",
    "must_show": [],
    "must_not_show": [],
    "props": [],
    "environment": ""
  },
  "art_direction": {
    "mood": [],
    "composition": "",
    "lighting": "",
    "background": "",
    "framing": ""
  },
  "image_style": {
    "medium": "photo | illustration | 3D | mixed",
    "style_family": "",
    "camera_feel": "",
    "lens_feel": "",
    "color_grade": "",
    "finish": ""
  },
  "copy_requirements": {
    "has_text": true,
    "text_lines": [],
    "verbatim": true,
    "prefer_overlay": true,
    "cta": ""
  },
  "technical_specs": {
    "aspect_ratio": "",
    "background": "opaque | transparent | auto",
    "variant_count": 1,
    "output_notes": []
  },
  "references": {
    "has_reference_images": true,
    "reference_types": [],
    "preserve_from_inputs": [],
    "change_from_inputs": []
  }
}
```

---

## Prompt generation strategy

### Output type 1: Full production prompt
Best for first-pass generation.

**Structure:**
1. Asset goal
2. Subject
3. Brand constraints
4. Art direction
5. Photography/rendering style
6. Composition and camera
7. Lighting and color
8. Copy handling
9. Technical specs
10. Negative constraints / avoid list

### Output type 2: Edit prompt
Best for iterative refinement.

**Structure:**
- Preserve:
- Change:
- Keep consistent:
- New instruction:
- Output requirements:

This aligns with the docs’ emphasis on high-fidelity, multi-turn edits and input-image preservation. citeturn701904search1turn701904search6

### Output type 3: Variation prompt set
Create 3–5 variants with controlled changes such as:
- mood,
- composition,
- lighting,
- crop,
- prop emphasis,
- audience tone.

### Output type 4: API-ready structured payload
The app can export a prompt plus config hints for later wiring into the Image API or Responses API.

---

## Prompt assembly rules

### Rule 1: Hard constraints first
Start with what must be preserved.

### Rule 2: State the asset purpose explicitly
Example categories:
- landing page hero,
- social ad,
- product launch visual,
- ecommerce gallery image.

### Rule 3: Prefer concrete nouns over vague adjectives
Instead of “cool luxury vibe,” convert to:
- brushed aluminum surface,
- dramatic side lighting,
- minimal shadow falloff,
- premium skincare campaign aesthetic.

### Rule 4: Distinguish mood from composition
Mood = emotional tone.
Composition = frame mechanics.

### Rule 5: Handle copy carefully
If the text is business-critical, suggest “leave clean negative space for post-production typography” unless the user insists on in-image text.

### Rule 6: Use references when identity matters
For people, products, packaging, or brand consistency, recommend input references.

### Rule 7: Keep edit prompts short and surgical
For revision turns, shorter “preserve/change” instructions are often more reliable than re-sending the entire brief.

---

## UX plan

### UI format
A compact multi-step form with a live preview panel.

### Layout
**Left column:** interview form  
**Right column:**
- structured brief preview,
- generated prompt preview,
- revision prompt preview,
- API payload preview.

### Recommended screens
1. Welcome / job type
2. Brand context
3. Subject and scene
4. Style and photography
5. Copy and specs
6. References upload
7. Output review

### UX helpers
- “I don’t know” options that map to smart defaults
- tooltips with examples
- preset style chips
- brand consistency warnings
- “needs reference image” badge
- “text should probably be overlaid later” warning

---

## Example question flow

### Minimal interview path
1. What are you trying to create?
2. Where will it be used?
3. What brand is it for?
4. What must stay on-brand?
5. What is the main subject?
6. What visual style do you want?
7. What photography or rendering style should it resemble?
8. Do you need text inside the image?
9. What size / aspect ratio do you need?
10. Do you have reference images to preserve identity or style?

### Advanced follow-ups
- Should the product be centered, off-center, or in-use?
- Do you want studio lighting, natural light, or cinematic lighting?
- Should the image feel editorial, luxury commercial, documentary, or UGC?
- Should the background be detailed, minimal, or transparent?
- What should be explicitly avoided?

---

## Recommended prompt templates

### Template A: New image generation
```md
Create a [asset type] for [brand/use case].

Primary objective:
[goal]

Main subject:
[subject]

Brand constraints that must be preserved:
- [constraint 1]
- [constraint 2]

Art direction:
- Mood: [mood]
- Composition: [composition]
- Background: [background]
- Lighting: [lighting]

Photography / rendering style:
- Medium: [photo / illustration / 3D]
- Style: [style family]
- Lens/camera feel: [camera feel]
- Color treatment: [grade]
- Finish: [finish]

Required elements:
- [element 1]
- [element 2]

Avoid:
- [avoid 1]
- [avoid 2]

Text handling:
[text instruction]

Output requirements:
- Aspect ratio: [ratio]
- Background: [background mode]
- Variants: [count]
```

### Template B: Edit prompt
```md
Use the input image(s) as reference.

Preserve exactly:
- [identity/product/packaging/background elements to keep]

Change only:
- [requested changes]

Keep consistent:
- [brand/color/material/wardrobe/face/packaging notes]

New art direction:
- [updated style/mood/composition]

Output requirements:
- [ratio/background/usage]
```

### Template C: Copy-sensitive ad image
```md
Create an image for [channel/use case].

The image should visually communicate: [message].

Do not rely on dense in-image typography. Leave clean composition space for post-production text overlay in the [area of frame].

Visually prioritize:
- [subject]
- [benefit cue]
- [brand cue]

Style:
- [style]
- [lighting]
- [composition]
- [color palette]
```

---

## Logic for smart recommendations

### When to recommend generation from scratch
Use when:
- no source asset exists,
- consistency is less critical,
- concept exploration is the main goal.

### When to recommend edit mode
Use when:
- product fidelity matters,
- a person or object must remain recognizable,
- there is an existing creative to refine.

### When to recommend reference images
Use when:
- brand consistency matters,
- product packaging must match,
- subject identity must be preserved,
- style transfer or continuity is desired.

### When to discourage text-in-image
Use when:
- precise legal copy is required,
- dense text is needed,
- layout must be exact,
- the asset is ad-critical.

---

## Technical implementation plan

### Frontend
Recommended stack:
- **Next.js** or **React**
- Tailwind CSS
- simple local state first, then persisted project state later

### Backend
Recommended stack:
- lightweight API route or server action
- one prompt-builder service
- one validation layer
- optional reference-asset metadata store

### Core modules
1. **Interview schema**
2. **Validation engine**
3. **Prompt compiler**
4. **Variant generator**
5. **Export formatter**

### Prompt compiler responsibilities
- normalize user answers,
- remove contradictions,
- prioritize hard constraints,
- convert vague terms into concrete descriptions,
- choose generate vs edit template,
- produce both long and concise outputs.

---

## Suggested app architecture

```text
UI form
  -> brief normalizer
  -> constraint classifier
  -> prompt compiler
  -> output formatter
  -> export panel
```

Optional later:

```text
reference uploads
  -> reference tagging
  -> preserve/change mapping
  -> edit prompt generator
```

---

## Validation rules

The app should flag:
- missing subject,
- missing usage context,
- missing aspect ratio,
- contradictory style instructions,
- critical text-in-image risk,
- edit request without source image,
- brand-sensitive request without references.

Example warnings:
- “You asked to preserve packaging exactly but did not attach a packaging reference.”
- “You requested dense legal copy inside the image; consider leaving negative space and adding text in design software.”
- “Your brief mixes documentary realism with glossy studio packshot. Choose a primary visual mode.”

---

## Deliverables for v1

### Must-have deliverables
- Interview UI
- Structured brief object
- Final generation prompt
- Edit prompt
- Variation prompt set
- Copy overlay recommendation
- Markdown export

### Nice-to-have deliverables
- Style preset library
- Saved brand profiles
- Prompt history
- “Why this prompt was generated” explanation

---

## Success metrics

### Product metrics
- Prompt completion rate
- Prompt copy/export rate
- Percentage of sessions producing a usable prompt
- Average number of revisions before user accepts prompt

### Quality metrics
- Brand consistency satisfaction
- First-generation usefulness
- Edit reliability
- Reduced ambiguity in briefs

---

## Build phases

### Phase 1: Planning and schema
- Finalize interview questions
- Finalize normalized data model
- Finalize prompt templates
- Define defaults and warnings

### Phase 2: UX prototype
- Build form flow
- Add live prompt preview
- Add validation and warnings

### Phase 3: Prompt intelligence
- Add smart transformations
- Add controlled variation generation
- Add edit-mode prompt logic

### Phase 4: Export and handoff
- Markdown export
- JSON export
- Copy to clipboard

### Phase 5: Optional direct generation integration
Later, connect to OpenAI image-generation endpoints or Responses API for in-app generation and edit workflows. OpenAI’s current docs support generation and edits through the Image API, and the broader image-generation tooling also supports GPT Image model workflows. citeturn701904search0turn701904search3turn701904search4

---

## Recommended v1 output format
The app should return this package to the user:

```md
# Final Prompt
...

# Edit Prompt
...

# Variation Prompts
1. ...
2. ...
3. ...

# Suggested Reference Inputs
- ...

# Production Notes
- ...
```

---

## Key design decision
The app should **not** try to be a general “AI art prompt enhancer.” It should be a **creative briefing and prompt-direction system** for GPT-Image-2 workflows.

That distinction matters because the highest-value outcome is not maximum adjective density. It is:
- clearer brief intake,
- better preservation of on-brand constraints,
- better separation of hard vs soft requirements,
- better generate/edit routing,
- cleaner iteration prompts.

---

## Recommendation for the next build step
After approving this plan, the best next artifact is a **product spec + screen map**, followed by either:
1. a clickable React prototype, or
2. the JSON schema and prompt-compiler logic for the app.
