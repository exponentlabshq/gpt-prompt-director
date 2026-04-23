export interface Objective {
  asset_type: string;
  business_goal: string;
  channel: string;
  audience: string;
  desired_response: string;
}

export interface BrandProfile {
  brand_name: string;
  personality: string[];
  must_keep: string[];
  avoid: string[];
  colors: string[];
  logo_rules: string;
}

export interface SubjectSpec {
  primary_subject: string;
  must_show: string[];
  must_not_show: string[];
  props: string[];
  environment: string;
}

export interface ArtDirection {
  mood: string[];
  composition: string;
  lighting: string;
  background: string;
  framing: string;
}

export interface ImageStyle {
  medium: "photo" | "illustration" | "3D" | "mixed" | "";
  style_family: string;
  camera_feel: string;
  lens_feel: string;
  color_grade: string;
  finish: string;
}

export interface CopyRequirements {
  has_text: boolean;
  text_lines: string[];
  verbatim: boolean;
  prefer_overlay: boolean;
  cta: string;
}

export interface TechnicalSpecs {
  aspect_ratio: string;
  background: "opaque" | "transparent" | "auto";
  variant_count: number;
  output_notes: string[];
}

export interface References {
  has_reference_images: boolean;
  reference_types: string[];
  preserve_from_inputs: string[];
  change_from_inputs: string[];
}

export type JobType = "generate" | "edit" | "campaign_set" | "variations";

export interface CreativeBrief {
  job_type: JobType;
  objective: Objective;
  brand_profile: BrandProfile;
  subject_spec: SubjectSpec;
  art_direction: ArtDirection;
  image_style: ImageStyle;
  copy_requirements: CopyRequirements;
  technical_specs: TechnicalSpecs;
  references: References;
}

export interface ValidationWarning {
  field: string;
  message: string;
  severity: "error" | "warning" | "info";
}

export interface GeneratedPrompts {
  generation_prompt: string;
  edit_prompt: string;
  variation_prompts: string[];
  production_notes: string[];
  reference_suggestions: string[];
}
