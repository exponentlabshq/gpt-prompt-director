# GPT-Image-2 Prompting Playbook

**Purpose:** Deep-research summary of the best current prompt formats and techniques for using OpenAI **`gpt-image-2`** to generate **on-brand creative assets**.

**Scope note:** OpenAI’s public guidance is split across current `gpt-image-2` docs, broader prompting guidance, and newer cookbook patterns demonstrated on GPT Image 1.5. Where this document recommends a technique for `gpt-image-2` that is shown most explicitly in GPT Image 1.5 examples, it is marked as an **inference** grounded in the shared GPT Image family behavior and the latest `gpt-image-2` image-generation docs.

---

## Executive summary

If you want the highest-quality, most controllable outputs from **`gpt-image-2`**, the best prompt format is **structured, constraint-heavy, and modular** rather than poetic or vague.

The most effective pattern is:

1. **State the asset type and business goal first**.
2. **Describe the subject and scene concretely**.
3. **Specify brand invariants explicitly**: colors, logo handling, typography feel, composition rules, audience, and prohibited elements.
4. **Separate “what must change” from “what must stay the same.”**
5. **Use reference images whenever consistency matters**.
6. **Iterate in small edits instead of rewriting the whole brief each time.**
7. **Treat text-in-image as fragile**: keep copy short, restate exact wording verbatim, and check outputs manually.

This aligns with OpenAI’s current docs that emphasize detailed prompting, multi-turn editing, high-fidelity reference handling, and the model’s remaining limitations around exact text rendering, composition precision, and recurring brand consistency. Sources: OpenAI image generation guide, tool docs, prompting guide, help center prompt-engineering guidance, the December 16, 2025 product post on the new ChatGPT Images experience, and the GPT Image 1.5 prompting cookbook. See [References](#references). 

---

## What the official sources say today

### 1) `gpt-image-2` is the current flagship in the image-generation guide

OpenAI’s current image-generation guide explicitly says the API supports GPT Image models including **`gpt-image-2`**, and presents it as the latest model in the guide’s overview. The guide also says you can use either:

- the **Image API** for a single prompt or edit,
- or the **Responses API** for conversational, multi-step, iterative image workflows.

This matters for prompting because **single-shot generation** and **iterative brand refinement** are different jobs. For one-off asset generation, use the Image API. For art direction, revisions, and systematic brand refinement, use the Responses API.

### 2) OpenAI now documents prompt optimization in the tool path

The image-generation tool docs state that the tool can **automatically optimize text inputs for improved performance**. Separately, the image-generation guide says that when using the image-generation tool in the Responses API, the mainline model can **automatically revise your prompt**, and you can inspect the `revised_prompt` field.

**Practical implication:**
- Start with a strong prompt anyway.
- If you use the Responses API tool path, inspect the revised prompt to learn what details the system found important.
- Use that revised prompt as a debugging signal when outputs drift from brand intent.

### 3) Editing and reference-image workflows are especially important for brand work

OpenAI’s docs emphasize that the edits flow supports:
- editing existing images,
- generating new images using one or more image references,
- masked edits for surgical changes.

For `gpt-image-2`, the docs say image inputs are always processed at **high fidelity automatically**. That makes reference-image workflows especially useful for brand-sensitive work like preserving packaging, layout cues, or visual identity elements.

### 4) The newest official product messaging strongly favors iterative brand workflows

In OpenAI’s December 16, 2025 post **“The new ChatGPT Images is here,”** OpenAI highlights:
- more precise edits,
- better preservation of important details,
- more consistent preservation of branded logos and key visuals across edits,
- improved text rendering,
- better suitability for marketing, branding, and ecommerce imagery.

Even though that post is framed around GPT Image 1.5 in ChatGPT/API, it is still highly relevant because it shows the direction of OpenAI’s recommended practice: **use image editing and refinement workflows, not just fresh generation, for professional creative production.**

### 5) OpenAI’s own cookbook examples prefer structured prompt blocks

The most revealing source for **format** is the GPT Image 1.5 cookbook. Across multiple examples, the prompts are not casual sentences. They are organized into blocks such as:

- `Scene:`
- `Mood:`
- `Style:`
- `Constraints:`
- `Character Consistency:`
- exact text directives like **“Include ONLY this card text (verbatim)”**

The notebook concludes that the key control levers are:
- **prompt structure**,
- **explicit constraints**,
- **small iterative changes**,
- and repeatedly restating invariants to prevent drift.

That is the clearest official evidence for the best prompt format.

---

## Best prompt format for `gpt-image-2`

## Recommended master structure

Use this order:

```text
[1] Asset goal
[2] Output type
[3] Subject / product / scene
[4] Brand style system
[5] Composition / framing
[6] Copy / text rules
[7] Change requests
[8] Invariants / must-preserve rules
[9] Negative constraints
[10] Quality / realism / finish
```

### Why this works

- It follows OpenAI’s general prompt-engineering guidance to be **clear, specific, and explicit**.
- It mirrors the successful formatting patterns in the cookbook.
- It reduces ambiguity between **creative freedom** and **brand control**.
- It gives you stable sections you can modify systematically across iterations.

---

## The highest-leverage prompting techniques

### Technique 1: Put the commercial objective first

Weak:

```text
Make a cool ad for our coffee brand.
```

Better:

```text
Create a premium social ad creative for a specialty coffee brand. The goal is to increase click-through for a new single-origin launch. The asset should feel premium, modern, warm, and giftable.
```

Why: OpenAI’s prompting guidance consistently favors direct, specific instructions over broad requests. The cookbook examples also start with the desired output and intended result.

---

### Technique 2: Specify asset type and channel

Always define what the image is **for**.

Examples:
- Hero banner
- Product detail page image
- Paid social square ad
- Mobile story format
- Billboard mockup
- Packaging concept
- Email header
- In-app promo card

This prevents generic compositions and helps constrain aspect ratio, density, focal point, and readability.

Example:

```text
Output type: Instagram feed ad, square composition, optimized for a strong central focal point and clean edges for safe mobile cropping.
```

---

### Technique 3: Use explicit brand blocks

For on-brand work, don’t bury the brand guidance in prose. Make it a distinct section.

```text
Brand style:
- Premium but approachable
- Minimal, elevated, editorial
- Warm neutrals with deep forest green accents
- Natural materials, tactile detail, understated luxury
- Avoid loud trend-driven design
```

This mirrors the cookbook’s use of labeled blocks like `Style:` and `Mood:`.

---

### Technique 4: Separate what changes from what stays fixed

This is one of the most important patterns in OpenAI’s image guidance and cookbook examples.

For edits:

```text
Change:
- Replace the background with a warm kitchen environment.
- Add subtle morning sunlight.

Preserve:
- Keep the exact product shape, label hierarchy, cap color, and front-facing orientation.
- Do not alter the logo, ingredient callouts, or package proportions.
```

Why: The cookbook repeatedly emphasizes that you should clearly distinguish between the requested transformation and the invariants. This is especially important for brand and packaging work.

---

### Technique 5: Use reference images whenever consistency matters

OpenAI’s docs explicitly support reference-image workflows and, for `gpt-image-2`, process input images at high fidelity automatically.

Use references for:
- existing products,
- packaging,
- logos,
- spokesperson likeness or recurring characters,
- campaign visual systems,
- prior successful assets you want to extend.

Best practice:

```text
Use the uploaded packshot as the primary reference.
Preserve the product silhouette, label layout, logo treatment, and color palette.
Generate a new hero scene around it.
```

For multi-reference prompts, state the role of each input:

```text
Reference roles:
- Image 1 = product packshot to preserve exactly
- Image 2 = lighting and mood reference
- Image 3 = set-design inspiration only, not a literal copy
```

That role-labeling pattern is an **inference** from OpenAI’s documented multi-image edit support plus cookbook examples that specify which input contributes which visual element.

---

### Technique 6: Prefer small iterative edits over giant rewrites

OpenAI’s guide highlights multi-turn editing; the cookbook explicitly recommends **small iterative changes**.

Better sequence:
1. Create a clean base asset.
2. Edit lighting only.
3. Edit environment only.
4. Edit copy placement only.
5. Edit seasonal variant only.

Instead of:

```text
Now make it wintry, more premium, more emotional, more realistic, more branded, and more social-ready.
```

Use:

```text
Edit only the atmosphere.
Make it feel like a winter evening.
Add gentle snowfall and slightly cooler ambient light.
Do not change product position, logo visibility, layout, crop, or typography.
```

---

### Technique 7: Restate invariants on every iteration

The cookbook explicitly says to restate invariants to prevent drift.

For example, every edit turn can repeat:

```text
Must remain unchanged:
- Product packaging geometry
- Logo artwork
- Brand colors
- Camera angle
- Main composition
```

This is tedious but effective.

---

### Technique 8: Treat text-in-image as a controlled exception

OpenAI says text rendering is **improved** but still a limitation, especially for precise placement and clarity.

Best practices:
- Keep text short.
- Request exact copy **verbatim**.
- Put text in its own section.
- Ask for only essential text in the image.
- If copy accuracy is business-critical, plan for human review or post-production.

Preferred format:

```text
Text rules:
- Include ONLY this headline, verbatim: "Brew Boldly"
- Include ONLY this subhead, verbatim: "Single-Origin Winter Release"
- No additional text
- No misspellings
- Keep text large and legible
```

This directly mirrors cookbook patterns like **“Include ONLY this card text (verbatim)”** and **“Include ONLY this packaging text (verbatim)”**.

---

### Technique 9: Use negative constraints aggressively

The cookbook frequently includes constraints such as:
- no logos,
- no watermarks,
- no copyrighted characters,
- no text.

For brand work, negative constraints are often the difference between “on-brand” and “almost.”

Examples:

```text
Constraints:
- No watermarks
- No stock-photo clichés
- No extra products
- No hands in frame
- No additional packaging claims
- No distorted label text
- No background clutter
```

---

### Technique 10: Specify composition rules, not just style adjectives

OpenAI’s docs warn that composition control can still be imperfect. So don’t just say “beautiful” or “premium.” State the layout.

Example:

```text
Composition:
- One centered hero product
- Eye-level camera angle
- Product occupies about 35% of frame height
- Clean negative space in the upper right for future copy overlay
- Soft foreground blur, sharp product focus
```

This is especially helpful for ecommerce, landing pages, and campaign systems where consistency matters more than novelty.

---

### Technique 11: Be concrete about realism cues

The cookbook’s photorealism guidance recommends prompting as if a real photo is being captured.

Use tangible photographic language:
- morning window light,
- shallow depth of field,
- realistic shadows,
- subtle lens falloff,
- natural textures,
- tactile materials,
- editorial still-life photography.

Example:

```text
Finish:
Photorealistic product photography with realistic glass reflections, soft natural window light, subtle contact shadows, accurate material texture, and believable depth of field.
```

---

### Technique 12: Generate multiple variants when exploring brand directions

The cookbook shows `n=4` for logo generation. That is a practical way to widen creative search before narrowing down.

Use multiple variants when you are still choosing:
- mood,
- composition,
- packaging direction,
- logo concept,
- seasonal art direction.

Then switch to edit mode once one direction is closest.

---

## Best prompt templates for on-brand creative assets

## Template A: Fresh-generation brand asset

```text
Create an image for [channel / asset type].

Goal:
[What the asset should accomplish commercially]

Subject:
[What is shown]

Brand style:
- [adjective 1]
- [adjective 2]
- [palette cues]
- [material / texture cues]
- [design system cues]

Composition:
- [camera angle]
- [focal point]
- [background]
- [negative space / cropping rules]

Text rules:
- Include ONLY this text, verbatim: "[headline]"
- Include ONLY this secondary text, verbatim: "[subhead]"
- No additional text

Constraints:
- No watermarks
- No extra objects
- No off-brand colors
- No clutter
- No distorted typography

Finish:
[photorealistic / illustrated / clean 3D / editorial / print-ready]
```

Best for:
- campaign concepts,
- ad creatives,
- initial product hero imagery,
- social posts,
- poster or packaging exploration.

---

## Template B: Brand-safe edit of an existing asset

```text
Edit the uploaded image.

Change:
- [specific requested changes]

Preserve exactly:
- [logo]
- [packaging geometry]
- [color palette]
- [label layout]
- [camera angle]
- [subject identity]

Brand style to maintain:
- [brand characteristics]

Constraints:
- Do not redesign the product
- Do not change text unless explicitly requested
- Do not add new elements outside the requested change
- Keep lighting and perspective believable
```

Best for:
- packaging refreshes,
- seasonal variants,
- background swaps,
- retail mockups,
- art-direction refinement.

---

## Template C: Multi-reference brand composite

```text
Create a new image using the uploaded references.

Reference roles:
- Image 1: preserve the product exactly
- Image 2: use for mood and lighting inspiration
- Image 3: use for environment style only

Goal:
[what final asset is for]

Scene:
[desired final scene]

Preserve:
- exact product silhouette
- logo artwork
- primary label colors

Adapt:
- surrounding environment
- props
- lighting atmosphere

Constraints:
- Do not alter the product branding
- Do not introduce unrelated objects
- Keep scale, perspective, and shadows realistic
```

Best for:
- ecommerce lifestyle imagery,
- campaign scene building,
- packaging-in-context compositions,
- catalog expansion from limited source material.

---

## Template D: Character or mascot consistency template

```text
Continue using the same character from the reference image.

Character consistency:
- same facial features
- same proportions
- same outfit / brand elements
- same color palette
- same overall personality

New scene:
[describe scene]

Style:
[illustration / 3D / photo / etc.]

Constraints:
- Do not redesign the character
- No extra text
- No watermarks
```

This is adapted from the cookbook’s story-continuation pattern and works well for mascots, spokescharacters, and recurring campaign visuals.

---

## Template E: Copy-sensitive promotional graphic

```text
Create a promotional graphic for [channel].

Visual direction:
[style, mood, composition]

Brand style:
[brand traits]

Include ONLY this text, verbatim:
"[exact text]"

Text requirements:
- large and highly legible
- clean placement
- high contrast against background
- no additional text
- no misspellings

Constraints:
- no watermarks
- no fake logos
- no decorative text blocks beyond the exact copy above
```

Use only when the in-image text is short and necessary.

---

## A strong default prompt formula for brand work

When you need one reusable house format, use this:

```text
Create a [asset type] for [brand / product / campaign].

Goal:
[commercial goal]

Audience:
[target audience]

Subject:
[what is shown]

Brand style:
- [trait]
- [trait]
- [trait]
- [palette]
- [materials / textures]

Composition:
- [angle]
- [framing]
- [background]
- [negative space]

Must preserve:
- [logo / product shape / label hierarchy / character identity]

Change or emphasize:
- [new feature or campaign angle]

Text rules:
- Include ONLY this text, verbatim: "[text]"
- No additional text

Constraints:
- No watermarks
- No clutter
- No off-brand colors
- No extra objects
- No distortion

Finish:
[photorealistic / editorial / crisp 3D / premium illustration]
```

---

## Example prompts

## Example 1: Premium product hero

```text
Create a homepage hero image for a premium sparkling water brand.

Goal:
Drive clicks to a new limited-edition flavor launch.

Audience:
Design-conscious adults who respond to clean, elevated packaging and lifestyle branding.

Subject:
One chilled can of blackberry sparkling water on a natural stone surface with subtle condensation.

Brand style:
- premium but approachable
- minimal and modern
- cool-toned neutrals with deep berry accents
- tactile materials, understated luxury
- editorial food-photography aesthetic

Composition:
- one centered hero can
- eye-level angle
- soft blurred background
- negative space in the upper left for future web copy

Text rules:
- No text in image

Constraints:
- No extra cans
- No fruit slices unless subtle and secondary
- No water splashes
- No clutter
- No off-brand bright colors

Finish:
Photorealistic studio product photography with realistic condensation, soft directional light, subtle contact shadows, and crisp label readability.
```

## Example 2: Seasonal edit while preserving packaging

```text
Edit the uploaded beverage can image.

Change:
- Place the can in a cozy winter tabletop setting
- Add warm holiday ambient lighting and subtle bokeh in the background

Preserve exactly:
- can shape
- logo artwork
- label hierarchy
- brand colors
- front-facing orientation

Brand style to maintain:
- premium
- modern
- restrained holiday mood
- elegant, not kitschy

Constraints:
- Do not redesign the packaging
- Do not change any text on the can
- No extra products
- No holiday clichés like Santa hats or cartoon effects
```

## Example 3: On-brand social ad with short copy

```text
Create a square Instagram ad for a luxury skincare serum.

Goal:
Promote a hydration-focused winter campaign.

Subject:
The serum bottle as the hero object on a clean reflective surface with soft morning light.

Brand style:
- quiet luxury
- clean clinical elegance
- pearl white, warm beige, soft champagne accents
- minimal premium skincare photography

Composition:
- centered bottle
- shallow depth of field
- generous negative space above and to the right

Text rules:
- Include ONLY this text, verbatim: "Deep Hydration, Soft Glow"
- No additional text
- Keep the text large, simple, and legible

Constraints:
- No clutter
- No flowers
- No water splashes
- No secondary product packaging
- No watermarks

Finish:
Photorealistic beauty-ad aesthetic with realistic glass reflections and soft studio lighting.
```

---

## How to prompt for logos and branded marks

OpenAI’s cookbook includes a logo-generation example and explicitly uses multiple variants (`n=4`). The December 2025 OpenAI product post also says newer GPT Image workflows are better at preserving branded logos and key visuals across edits.

### Best practices for logo prompts

- Keep the brief simple.
- Specify shape language and usage context.
- Avoid overloaded symbolism.
- Generate multiple options first.
- Once one direction works, refine through edits.

Template:

```text
Create 4 logo concepts for [brand name].

Brand traits:
- [trait]
- [trait]
- [trait]

Design direction:
- simple
- distinctive
- scalable
- works in monochrome and color

Visual cues:
- [shape language]
- [symbolic cues]

Constraints:
- no mockup background
- no watermark
- no tiny illegible details
- no imitation of existing famous logos
```

---

## How to prompt for ecommerce catalog expansion

This is one of the strongest use cases supported by OpenAI’s public guidance. The December 2025 OpenAI post explicitly mentions ecommerce teams generating product image catalogs from single-source inputs.

Best pattern:
1. Start from a high-quality packshot.
2. Preserve product identity exactly.
3. Create scene variants around it.
4. Iterate by context only.

Template:

```text
Use the uploaded packshot as the primary product reference.

Create a new ecommerce lifestyle image for [product].

Preserve exactly:
- product silhouette
- branding
- label layout
- cap / closure design
- material finish

Scene:
[desired usage context]

Style:
clean premium retail photography with realistic lighting and believable scale.

Constraints:
- do not redesign product packaging
- no additional branded items
- no label distortion
- no clutter
```

---

## How to prompt for layouts, infographics, and UI mockups

These are possible, but OpenAI’s docs still warn about precision limits in composition and text placement. The cookbook shows workable examples for UI mockups and infographic-like transformations, but you should be realistic about precision.

### Best practices

- Keep copy sparse.
- Ask for hierarchy, not pixel-perfect layout.
- Use the image output as concept art or draft direction unless exact placement is unnecessary.
- For exact production UI or exact typography, use human design tools after generation.

Template:

```text
Create a realistic mobile app UI mockup for [use case].

Show:
- [screen elements]
- [content hierarchy]

Style:
- clean and practical
- real product design, not futuristic fantasy UI
- simple spacing, clear typography, restrained color use

Constraints:
- no placeholder lorem ipsum
- no extra screens
- no cluttered layout
```

This closely follows the cookbook UI mockup style.

---

## Prompting patterns that are weaker

### 1) Vague aesthetic-only prompting

```text
Make it super premium and beautiful.
```

Too ambiguous. Premium to whom? Through what visual signals?

### 2) One giant paragraph with mixed priorities

If composition, brand constraints, text rules, and edit instructions are mixed together, the model has to infer priority order.

### 3) Failing to declare invariants

If you do not state what must remain unchanged, the model may “helpfully” redesign the very thing you wanted preserved.

### 4) Long text blocks without verbatim control

If text matters, isolate it and state **ONLY this text, verbatim**.

### 5) Trying to solve brand consistency with fresh generation alone

For recurring products, mascots, or branded systems, editing from reference images is usually more reliable than regenerating from scratch each time.

---

## Operational recommendations for production teams

### Use this workflow

**Phase 1: exploration**
- generate 4–8 variants
- compare mood, composition, and brand fit

**Phase 2: selection**
- pick the closest option
- move to edit mode

**Phase 3: refinement**
- one change per turn
- restate invariants every turn

**Phase 4: validation**
- check logo correctness
- check copy spelling
- check layout safety for channel crops
- check brand palette and prohibited elements

This workflow is an **inference** synthesized from OpenAI’s documented support for multi-turn editing, automatic prompt revision in the Responses tool path, the cookbook’s iterative-editing recommendations, and OpenAI’s stated remaining limitations around exact text placement and consistency.

---

## Suggested house style guide for prompting `gpt-image-2`

If you want an internal standard for your team, use this checklist for every prompt:

### Required fields
- Asset type
- Goal
- Subject
- Brand style
- Composition
- Preserve rules
- Change rules
- Text rules
- Constraints
- Finish

### Optional fields
- Audience
- Reference role labels
- Seasonal / campaign context
- Channel crop safety
- Region / cultural context

### Review checklist
- Is the output clearly tied to a channel or use case?
- Are brand invariants explicit?
- Are negative constraints explicit?
- Is in-image text minimal and verbatim?
- Could this be split into two smaller edit steps?

---

## Bottom line

The best way to prompt **`gpt-image-2`** for on-brand creative assets is **not** to write more florid prose. It is to write a **tighter creative brief**.

The strongest current OpenAI-grounded format is:

- **structured sections**,
- **explicit constraints**,
- **clear preserve-vs-change language**,
- **reference-image use for consistency**,
- **small iterative edits**, and
- **careful handling of text in image**.

For brand work, the most dependable mindset is:

> Build the first draft with generation, but build the final asset with edits.

That principle is the clearest throughline across OpenAI’s latest image docs, tool behavior, product messaging, and cookbook examples.

---

## References

1. OpenAI Developers. **Image generation - OpenAI API**. Current guide covering `gpt-image-2`, Image API vs Responses API, edits, revised prompts, input fidelity, output controls, and limitations.  
   https://developers.openai.com/api/docs/guides/image-generation

2. OpenAI Developers. **Image generation | OpenAI API**. Tool docs stating the image generation tool uses GPT Image models including `gpt-image-2` and automatically optimizes text inputs.  
   https://developers.openai.com/api/docs/guides/tools-image-generation

3. OpenAI Developers. **Prompting | OpenAI API**. Official prompting overview emphasizing specificity and experimentation.  
   https://developers.openai.com/api/docs/guides/prompting

4. OpenAI Help Center. **Best practices for prompt engineering with the OpenAI API**. General official prompt-engineering guidance emphasizing clarity and specificity.  
   https://help.openai.com/en/articles/6654000-best-practices-for-prompt-engineering-with-the-openai-api

5. OpenAI. **The new ChatGPT Images is here** (December 16, 2025). Product post describing more precise edits, better preservation of important details, improved text rendering, and stronger brand/ecommerce use cases in GPT Image 1.5 workflows.  
   https://openai.com/index/new-chatgpt-images-is-here/

6. OpenAI Cookbook. **GPT-image-1.5 Prompting Guide**. Official cookbook notebook demonstrating structured prompts, explicit constraints, iterative editing, logo generation, UI mockups, consistency handling, and verbatim text patterns.  
   https://developers.openai.com/cookbook/examples/multimodal/image-gen-1.5-prompting_guide
