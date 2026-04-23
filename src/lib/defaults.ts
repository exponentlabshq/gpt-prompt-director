import { CreativeBrief } from "./types";

export const defaultBrief: CreativeBrief = {
  job_type: "generate",
  objective: {
    asset_type: "",
    business_goal: "",
    channel: "",
    audience: "",
    desired_response: "",
  },
  brand_profile: {
    brand_name: "",
    personality: [],
    must_keep: [],
    avoid: [],
    colors: [],
    logo_rules: "",
  },
  subject_spec: {
    primary_subject: "",
    must_show: [],
    must_not_show: [],
    props: [],
    environment: "",
  },
  art_direction: {
    mood: [],
    composition: "",
    lighting: "",
    background: "",
    framing: "",
  },
  image_style: {
    medium: "",
    style_family: "",
    camera_feel: "",
    lens_feel: "",
    color_grade: "",
    finish: "",
  },
  copy_requirements: {
    has_text: false,
    text_lines: [],
    verbatim: true,
    prefer_overlay: false,
    cta: "",
  },
  technical_specs: {
    aspect_ratio: "",
    background: "opaque",
    variant_count: 1,
    output_notes: [],
  },
  references: {
    has_reference_images: false,
    reference_types: [],
    preserve_from_inputs: [],
    change_from_inputs: [],
  },
};

export const ASSET_TYPES = [
  "Hero banner",
  "Social media ad",
  "Product detail page image",
  "Email header",
  "Story / Reel format",
  "Billboard / poster",
  "Packaging concept",
  "In-app promo card",
  "Campaign key visual",
  "Ecommerce lifestyle image",
];

export const CHANNELS = [
  "Instagram feed",
  "Instagram Story/Reel",
  "Facebook ad",
  "TikTok",
  "LinkedIn",
  "Twitter/X",
  "Landing page",
  "Email",
  "Ecommerce PDP",
  "Print / OOH",
  "Presentation",
];

export const BRAND_PERSONALITIES = [
  "Premium",
  "Approachable",
  "Playful",
  "Minimalist",
  "Bold",
  "Elegant",
  "Techy",
  "Organic",
  "Editorial",
  "Luxury",
  "Youthful",
  "Corporate",
  "Artisan",
  "Clinical",
  "Warm",
  "Edgy",
];

export const MOODS = [
  "Aspirational",
  "Calm",
  "Energetic",
  "Cozy",
  "Dramatic",
  "Fresh",
  "Nostalgic",
  "Confident",
  "Whimsical",
  "Sophisticated",
  "Warm",
  "Cool",
  "Festive",
  "Serene",
];

export const MEDIUMS = [
  { value: "photo" as const, label: "Photography" },
  { value: "illustration" as const, label: "Illustration" },
  { value: "3D" as const, label: "3D Render" },
  { value: "mixed" as const, label: "Mixed Media" },
];

export const STYLE_FAMILIES = [
  "Commercial studio",
  "Editorial",
  "Documentary",
  "Luxury commercial",
  "UGC / authentic",
  "Cinematic",
  "Flat lay",
  "Still life",
  "Fashion editorial",
  "Food photography",
  "Product photography",
  "Lifestyle",
  "Architectural",
  "Abstract",
];

export const LIGHTING_OPTIONS = [
  "Soft natural window light",
  "Dramatic side lighting",
  "Studio three-point lighting",
  "Golden hour / warm ambient",
  "Cool overcast / diffused",
  "High-key bright",
  "Low-key moody",
  "Neon / colored accent",
  "Backlit / rim light",
  "Morning light",
];

export const FRAMING_OPTIONS = [
  "Close-up",
  "Medium shot",
  "Wide / full scene",
  "Overhead / bird's eye",
  "Eye-level",
  "Low angle",
  "Dutch angle",
  "Over-the-shoulder",
];

export const COMPOSITION_OPTIONS = [
  "Centered hero subject",
  "Rule of thirds",
  "Symmetrical",
  "Asymmetrical with negative space",
  "Leading lines",
  "Frame within a frame",
  "Minimalist with breathing room",
  "Dense / layered",
];

export const FINISH_OPTIONS = [
  "Clean and crisp",
  "Glossy / polished",
  "Matte / soft",
  "Grainy / filmic",
  "High contrast",
  "Desaturated",
  "Warm-toned",
  "Cool-toned",
  "Vibrant / saturated",
];

export const ASPECT_RATIOS = [
  { value: "1:1", label: "1:1 — Square" },
  { value: "4:5", label: "4:5 — Instagram portrait" },
  { value: "9:16", label: "9:16 — Story / Reel" },
  { value: "16:9", label: "16:9 — Landscape / hero" },
  { value: "4:3", label: "4:3 — Standard" },
  { value: "3:2", label: "3:2 — Photo" },
  { value: "21:9", label: "21:9 — Ultrawide banner" },
];

export const COLOR_GRADE_OPTIONS = [
  "Natural / true-to-life",
  "Warm golden",
  "Cool blue",
  "Desaturated / muted",
  "High saturation / vivid",
  "Monochromatic",
  "Earthy / organic tones",
  "Pastel / soft",
  "Dark and moody",
  "Film emulation",
];
