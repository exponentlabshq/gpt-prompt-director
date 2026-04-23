import { CreativeBrief, ValidationWarning } from "./types";

export function validateBrief(brief: CreativeBrief): ValidationWarning[] {
  const warnings: ValidationWarning[] = [];

  if (!brief.subject_spec.primary_subject) {
    warnings.push({
      field: "subject_spec.primary_subject",
      message: "Missing subject — the prompt needs a clear main subject.",
      severity: "error",
    });
  }

  if (!brief.objective.channel && !brief.objective.asset_type) {
    warnings.push({
      field: "objective.channel",
      message: "No usage context — add a channel or asset type for better results.",
      severity: "warning",
    });
  }

  if (!brief.technical_specs.aspect_ratio) {
    warnings.push({
      field: "technical_specs.aspect_ratio",
      message: "No aspect ratio set — the output may not match your layout needs.",
      severity: "warning",
    });
  }

  if (
    brief.copy_requirements.has_text &&
    brief.copy_requirements.text_lines.length > 0
  ) {
    const totalLength = brief.copy_requirements.text_lines.join(" ").length;
    if (totalLength > 80) {
      warnings.push({
        field: "copy_requirements.text_lines",
        message:
          "Dense text in-image is risky — consider leaving negative space and adding text in design software.",
        severity: "warning",
      });
    }
  }

  if (
    brief.copy_requirements.has_text &&
    brief.copy_requirements.text_lines.some((l) => l.length > 40)
  ) {
    warnings.push({
      field: "copy_requirements.text_lines",
      message:
        "Long text lines may render imperfectly. Keep copy short for best results.",
      severity: "info",
    });
  }

  if (
    brief.job_type === "edit" &&
    !brief.references.has_reference_images
  ) {
    warnings.push({
      field: "references.has_reference_images",
      message:
        "Edit mode selected but no reference images indicated — edits require a source image.",
      severity: "error",
    });
  }

  if (
    brief.brand_profile.brand_name &&
    brief.brand_profile.must_keep.length === 0 &&
    !brief.references.has_reference_images
  ) {
    warnings.push({
      field: "references",
      message:
        "Brand-sensitive request without references — attach brand assets for better consistency.",
      severity: "info",
    });
  }

  if (
    brief.image_style.medium === "photo" &&
    brief.image_style.style_family.toLowerCase().includes("illustration")
  ) {
    warnings.push({
      field: "image_style",
      message:
        "Medium is photography but style suggests illustration — pick a primary visual mode.",
      severity: "warning",
    });
  }

  return warnings;
}
