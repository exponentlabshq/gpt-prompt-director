import { CreativeBrief, GeneratedPrompts } from "./types";

function joinList(items: string[]): string {
  return items.filter(Boolean).join(", ");
}

function bulletList(items: string[]): string {
  return items
    .filter(Boolean)
    .map((i) => `- ${i}`)
    .join("\n");
}

function buildGenerationPrompt(brief: CreativeBrief): string {
  const sections: string[] = [];

  // 1. Asset goal
  const assetDesc = [brief.objective.asset_type, brief.objective.channel]
    .filter(Boolean)
    .join(" for ");
  const brandPart = brief.brand_profile.brand_name
    ? ` for ${brief.brand_profile.brand_name}`
    : "";
  sections.push(
    `Create a ${assetDesc || "creative image"}${brandPart}.`
  );

  // 2. Goal
  if (brief.objective.business_goal) {
    sections.push(`Goal:\n${brief.objective.business_goal}`);
  }

  // 3. Audience
  if (brief.objective.audience) {
    sections.push(`Audience:\n${brief.objective.audience}`);
  }

  // 4. Subject
  if (brief.subject_spec.primary_subject) {
    let subjectBlock = `Subject:\n${brief.subject_spec.primary_subject}`;
    if (brief.subject_spec.environment) {
      subjectBlock += ` in ${brief.subject_spec.environment}`;
    }
    if (brief.subject_spec.props.length > 0) {
      subjectBlock += `\nProps: ${joinList(brief.subject_spec.props)}`;
    }
    sections.push(subjectBlock);
  }

  // 5. Brand style
  const brandTraits = [
    ...brief.brand_profile.personality,
    ...(brief.brand_profile.colors.length > 0
      ? [`Color palette: ${joinList(brief.brand_profile.colors)}`]
      : []),
  ];
  if (brandTraits.length > 0) {
    sections.push(`Brand style:\n${bulletList(brandTraits)}`);
  }

  // 6. Composition / framing
  const compParts: string[] = [];
  if (brief.art_direction.framing) compParts.push(brief.art_direction.framing);
  if (brief.art_direction.composition)
    compParts.push(brief.art_direction.composition);
  if (brief.art_direction.background)
    compParts.push(`Background: ${brief.art_direction.background}`);
  if (brief.image_style.camera_feel)
    compParts.push(`Camera: ${brief.image_style.camera_feel}`);
  if (compParts.length > 0) {
    sections.push(`Composition:\n${bulletList(compParts)}`);
  }

  // 7. Lighting and mood
  const moodLightParts: string[] = [];
  if (brief.art_direction.mood.length > 0)
    moodLightParts.push(`Mood: ${joinList(brief.art_direction.mood)}`);
  if (brief.art_direction.lighting)
    moodLightParts.push(`Lighting: ${brief.art_direction.lighting}`);
  if (brief.image_style.color_grade)
    moodLightParts.push(`Color treatment: ${brief.image_style.color_grade}`);
  if (moodLightParts.length > 0) {
    sections.push(bulletList(moodLightParts));
  }

  // 8. Must preserve
  if (brief.brand_profile.must_keep.length > 0) {
    sections.push(
      `Must preserve:\n${bulletList(brief.brand_profile.must_keep)}`
    );
  }

  // 9. Must show
  if (brief.subject_spec.must_show.length > 0) {
    sections.push(
      `Required elements:\n${bulletList(brief.subject_spec.must_show)}`
    );
  }

  // 10. Text rules
  if (brief.copy_requirements.has_text && brief.copy_requirements.text_lines.length > 0) {
    const textSection = brief.copy_requirements.text_lines
      .map((line) => `- Include ONLY this text, verbatim: "${line}"`)
      .join("\n");
    sections.push(
      `Text rules:\n${textSection}\n- No additional text\n- No misspellings\n- Keep text large and legible`
    );
  } else if (brief.copy_requirements.prefer_overlay) {
    sections.push(
      "Text rules:\n- No text in image\n- Leave clean negative space for post-production text overlay"
    );
  } else {
    sections.push("Text rules:\n- No text in image");
  }

  // 11. Constraints / avoid
  const avoidItems = [
    ...brief.brand_profile.avoid,
    ...brief.subject_spec.must_not_show,
    "No watermarks",
    "No clutter",
  ];
  sections.push(`Constraints:\n${bulletList(avoidItems)}`);

  // 12. Finish
  const finishParts: string[] = [];
  if (brief.image_style.medium) {
    const mediumMap: Record<string, string> = {
      photo: "Photorealistic",
      illustration: "Illustrated",
      "3D": "3D rendered",
      mixed: "Mixed media",
    };
    finishParts.push(mediumMap[brief.image_style.medium] || brief.image_style.medium);
  }
  if (brief.image_style.style_family)
    finishParts.push(brief.image_style.style_family.toLowerCase());
  if (brief.image_style.finish) finishParts.push(brief.image_style.finish.toLowerCase());
  if (brief.image_style.lens_feel) finishParts.push(brief.image_style.lens_feel);
  if (finishParts.length > 0) {
    sections.push(`Finish:\n${finishParts.join(", ")}.`);
  }

  // 13. Output requirements
  const outputParts: string[] = [];
  if (brief.technical_specs.aspect_ratio)
    outputParts.push(`Aspect ratio: ${brief.technical_specs.aspect_ratio}`);
  if (brief.technical_specs.background !== "opaque")
    outputParts.push(`Background: ${brief.technical_specs.background}`);
  if (outputParts.length > 0) {
    sections.push(`Output requirements:\n${bulletList(outputParts)}`);
  }

  return sections.join("\n\n");
}

function buildEditPrompt(brief: CreativeBrief): string {
  const sections: string[] = [];

  sections.push("Use the input image(s) as reference.");

  // Preserve
  const preserveItems = [
    ...brief.brand_profile.must_keep,
    ...brief.references.preserve_from_inputs,
  ];
  if (preserveItems.length > 0) {
    sections.push(`Preserve exactly:\n${bulletList(preserveItems)}`);
  }

  // Change
  const changeItems = [...brief.references.change_from_inputs];
  if (brief.objective.business_goal) {
    changeItems.push(brief.objective.business_goal);
  }
  if (changeItems.length > 0) {
    sections.push(`Change only:\n${bulletList(changeItems)}`);
  }

  // Brand consistency
  const brandItems = [
    ...brief.brand_profile.personality.map((p) => p.toLowerCase()),
    ...(brief.brand_profile.colors.length > 0
      ? [`Brand colors: ${joinList(brief.brand_profile.colors)}`]
      : []),
  ];
  if (brandItems.length > 0) {
    sections.push(
      `Brand style to maintain:\n${bulletList(brandItems)}`
    );
  }

  // New art direction
  const artParts: string[] = [];
  if (brief.art_direction.mood.length > 0)
    artParts.push(`Mood: ${joinList(brief.art_direction.mood)}`);
  if (brief.art_direction.lighting)
    artParts.push(`Lighting: ${brief.art_direction.lighting}`);
  if (brief.art_direction.composition)
    artParts.push(`Composition: ${brief.art_direction.composition}`);
  if (artParts.length > 0) {
    sections.push(`New art direction:\n${bulletList(artParts)}`);
  }

  // Constraints
  const constraints = [
    ...brief.brand_profile.avoid,
    ...brief.subject_spec.must_not_show,
    "Do not redesign the product",
    "Do not add new elements outside the requested change",
  ];
  sections.push(`Constraints:\n${bulletList(constraints)}`);

  // Output
  const outputParts: string[] = [];
  if (brief.technical_specs.aspect_ratio)
    outputParts.push(`Aspect ratio: ${brief.technical_specs.aspect_ratio}`);
  if (outputParts.length > 0) {
    sections.push(`Output requirements:\n${bulletList(outputParts)}`);
  }

  return sections.join("\n\n");
}

function buildVariationPrompts(brief: CreativeBrief): string[] {
  const base = brief.subject_spec.primary_subject || "the subject";
  const brandName = brief.brand_profile.brand_name
    ? ` for ${brief.brand_profile.brand_name}`
    : "";

  const variations: { label: string; twist: string }[] = [
    {
      label: "Mood shift",
      twist: "with a warmer, more intimate atmosphere and softer lighting",
    },
    {
      label: "Composition shift",
      twist: "using an overhead bird's-eye perspective with flat-lay composition",
    },
    {
      label: "Lighting shift",
      twist: "with dramatic side lighting and deeper shadows for a bold, editorial feel",
    },
  ];

  return variations.map(({ label, twist }) => {
    const assetType = brief.objective.asset_type || "creative image";
    return `[${label}]\nCreate a ${assetType}${brandName} featuring ${base} ${twist}.\n\nKeep all brand constraints, colors, and identity consistent with the original brief.\n\nConstraints:\n- No watermarks\n- No clutter\n- Maintain brand consistency`;
  });
}

function buildProductionNotes(brief: CreativeBrief): string[] {
  const notes: string[] = [];

  if (brief.copy_requirements.has_text && brief.copy_requirements.text_lines.length > 0) {
    notes.push(
      "Text rendering in AI-generated images can be imperfect. Verify all copy for accuracy and consider post-production overlay for business-critical text."
    );
  }

  if (brief.job_type === "generate" && brief.brand_profile.brand_name) {
    notes.push(
      "For best brand consistency, use reference images of your actual product/packaging. Edit workflows preserve identity better than fresh generation."
    );
  }

  if (brief.technical_specs.variant_count > 1) {
    notes.push(
      `Generate ${brief.technical_specs.variant_count} variants to explore directions, then switch to edit mode to refine the best one.`
    );
  }

  if (brief.image_style.medium === "photo") {
    notes.push(
      "For photorealistic results, use tangible photographic language: real material textures, realistic shadows, natural lighting behavior, and believable depth of field."
    );
  }

  return notes;
}

function buildReferenceSuggestions(brief: CreativeBrief): string[] {
  const suggestions: string[] = [];

  if (brief.brand_profile.brand_name && !brief.references.has_reference_images) {
    suggestions.push("Upload a product packshot to preserve packaging identity.");
    suggestions.push("Upload a brand moodboard or style reference for visual consistency.");
  }

  if (brief.brand_profile.must_keep.some((k) => k.toLowerCase().includes("logo"))) {
    suggestions.push("Attach the actual logo file as a reference image.");
  }

  if (brief.job_type === "edit") {
    suggestions.push("Attach the source image you want to edit.");
  }

  return suggestions;
}

export function compilePrompts(brief: CreativeBrief): GeneratedPrompts {
  return {
    generation_prompt: buildGenerationPrompt(brief),
    edit_prompt: buildEditPrompt(brief),
    variation_prompts: buildVariationPrompts(brief),
    production_notes: buildProductionNotes(brief),
    reference_suggestions: buildReferenceSuggestions(brief),
  };
}

export function exportAsMarkdown(prompts: GeneratedPrompts): string {
  let md = "";

  md += "# Final Generation Prompt\n\n";
  md += prompts.generation_prompt + "\n\n";

  md += "---\n\n";
  md += "# Edit Prompt\n\n";
  md += prompts.edit_prompt + "\n\n";

  md += "---\n\n";
  md += "# Variation Prompts\n\n";
  prompts.variation_prompts.forEach((v, i) => {
    md += `## Variant ${i + 1}\n\n${v}\n\n`;
  });

  if (prompts.reference_suggestions.length > 0) {
    md += "---\n\n";
    md += "# Suggested Reference Inputs\n\n";
    md += prompts.reference_suggestions.map((r) => `- ${r}`).join("\n") + "\n\n";
  }

  if (prompts.production_notes.length > 0) {
    md += "---\n\n";
    md += "# Production Notes\n\n";
    md += prompts.production_notes.map((n) => `- ${n}`).join("\n") + "\n";
  }

  return md;
}

export function exportAsJSON(brief: CreativeBrief, prompts: GeneratedPrompts): string {
  return JSON.stringify({ brief, prompts }, null, 2);
}
