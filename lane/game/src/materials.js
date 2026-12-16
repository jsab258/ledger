// Material table: links geometry bucket names to texture sets and shading params.

export const MATERIALS = {
  // --- structural, direct matches with texture map names
  concrete_wall: { map: 'concrete_wall', tint: [1.0, 1.0, 1.0] },
  concrete_floor: { map: 'concrete_floor', tint: [1.0, 1.0, 1.0] },
  metal_panel: { map: 'metal_panel', tint: [1.0, 1.0, 1.0] },
  metal_panel_dark: { map: 'metal_panel_dark', tint: [1.0, 1.0, 1.0] },
  metal_red: { map: 'metal_red', tint: [1.0, 1.0, 1.0] },
  metal_plate: { map: 'metal_plate', tint: [1.0, 1.0, 1.0] },
  hazard: { map: 'hazard', tint: [1.0, 1.0, 1.0] },
  pipe: { map: 'pipe', tint: [1.0, 1.0, 1.0] },
  rust: { map: 'rust', tint: [1.0, 1.0, 1.0] },
  grunge: { map: 'grunge', tint: [0.45, 0.46, 0.48], roughMul: 0.9, metalMul: 0.6 },

  // --- tinted props
  grunge_olive: { map: 'metal_panel_dark', tint: [0.76, 0.86, 0.56], roughMul: 1.15, metalMul: 0.25, normalStrength: 0.9 },
  grunge_tan: { map: 'metal_panel_dark', tint: [1.05, 0.88, 0.6], roughMul: 1.15, metalMul: 0.25, normalStrength: 0.9 },
  grunge_dark: { map: 'grunge', tint: [0.12, 0.13, 0.15], roughMul: 0.9, metalMul: 0.3, normalStrength: 0.5 },

  // --- emissive
  lamp_warm: { map: 'lamp', tint: [1.0, 0.88, 0.7], emissive: [1.0, 0.78, 0.5], emissiveStrength: 10.0, roughMul: 1.0, metalMul: 0.0 },
  lamp_cool: { map: 'lamp', tint: [0.88, 0.94, 1.0], emissive: [0.72, 0.86, 1.0], emissiveStrength: 9.0, roughMul: 1.0, metalMul: 0.0 },
  emit_red: { map: 'grunge', tint: [0.9, 0.2, 0.15], emissive: [1.0, 0.07, 0.04], emissiveStrength: 7.0, roughMul: 0.8, metalMul: 0.0 },
  emit_cyan: { map: 'grunge', tint: [0.25, 0.65, 0.8], emissive: [0.12, 0.72, 1.0], emissiveStrength: 2.0, roughMul: 0.8, metalMul: 0.0 },
  emit_green: { map: 'grunge', tint: [0.25, 0.8, 0.35], emissive: [0.2, 1.0, 0.38], emissiveStrength: 2.0, roughMul: 0.8, metalMul: 0.0 },
  emit_orange: { map: 'grunge', tint: [0.9, 0.5, 0.2], emissive: [1.0, 0.45, 0.1], emissiveStrength: 2.2, roughMul: 0.8, metalMul: 0.0 },
  screen_cyan: { map: 'grunge', tint: [0.15, 0.55, 0.65], emissive: [0.12, 0.6, 0.85], emissiveStrength: 1.3, roughMul: 0.6, metalMul: 0.0, normalStrength: 0.4 },
  screen_orange: { map: 'grunge', tint: [0.6, 0.35, 0.15], emissive: [0.95, 0.42, 0.1], emissiveStrength: 1.3, roughMul: 0.6, metalMul: 0.0, normalStrength: 0.4 },

  // --- see-through
  glass: { map: 'grunge', tint: [0.12, 0.18, 0.2], opacity: 0.16, roughMul: 0.08, metalMul: 0.0, normalStrength: 0.2, blend: 'alpha' },

  // --- night sky seen through the skylights
  sky_night: { map: 'grunge', tint: [0.05, 0.08, 0.15], emissive: [0.1, 0.16, 0.34], emissiveStrength: 1.4, roughMul: 1.0, metalMul: 0.0, normalStrength: 0.0 },

  // --- dynamic object colours (enemies, weapon, effects)
  gun_metal: { map: 'gunmetal', tint: [1.15, 1.15, 1.18], roughMul: 0.95, metalMul: 0.55, noShadow: true },
  gun_polymer: { map: 'polymer', tint: [1.0, 1.0, 1.0], roughMul: 1.0, metalMul: 1.0, noShadow: true },
  drone_shell: { map: 'metal_panel_dark', tint: [0.9, 0.92, 0.95], roughMul: 0.8 },
  glove: { map: 'fabric', tint: [1.0, 1.0, 1.0], roughMul: 1.0, metalMul: 1.0, noShadow: true, normalStrength: 1.0 },
  gun_accent: { map: 'gunmetal', tint: [1.9, 1.05, 0.85], roughMul: 0.8, metalMul: 1.0, noShadow: true },
  sight_glow: { map: 'grunge', tint: [1.0, 0.35, 0.2], emissive: [1.0, 0.15, 0.08], emissiveStrength: 10.0, roughMul: 0.5, metalMul: 0.0, noShadow: true },
  drone_dark: { map: 'grunge', tint: [0.09, 0.1, 0.11], roughMul: 0.6, metalMul: 0.4 },
  drone_eye: { map: 'grunge', tint: [1.0, 0.3, 0.2], emissive: [1.0, 0.12, 0.06], emissiveStrength: 14.0, roughMul: 0.6, metalMul: 0.0 },
  drone_eye_amber: { map: 'grunge', tint: [1.0, 0.6, 0.2], emissive: [1.0, 0.42, 0.08], emissiveStrength: 16.0, roughMul: 0.6, metalMul: 0.0 },
  drone_eye_blue: { map: 'grunge', tint: [0.3, 0.7, 1.0], emissive: [0.25, 0.7, 1.0], emissiveStrength: 14.0, roughMul: 0.6, metalMul: 0.0 },
  sign_pump: { map: 'sign_pump', tint: [1, 1, 1], emissive: [1.0, 0.95, 0.85], emissiveStrength: 0.35, roughMul: 1.0, metalMul: 0.0, noShadow: true },
  sign_danger: { map: 'sign_danger', tint: [1, 1, 1], emissive: [1.0, 0.85, 0.4], emissiveStrength: 0.3, roughMul: 1.0, metalMul: 0.0, noShadow: true },
  sign_airlock: { map: 'sign_airlock', tint: [1, 1, 1], emissive: [1.0, 0.95, 0.85], emissiveStrength: 0.35, roughMul: 1.0, metalMul: 0.0, noShadow: true },
  sign_extract: { map: 'sign_extract', tint: [1, 1, 1], emissive: [0.45, 1.0, 0.6], emissiveStrength: 0.6, roughMul: 1.0, metalMul: 0.0, noShadow: true },
  sign_control: { map: 'sign_control', tint: [1, 1, 1], emissive: [0.9, 0.95, 1.0], emissiveStrength: 0.35, roughMul: 1.0, metalMul: 0.0, noShadow: true },

  decal_hole: { map: 'hole', tint: [0.9, 0.85, 0.8], roughMul: 1.0, metalMul: 0.0, normalStrength: 0.7, decal: true, noCull: true, noShadow: true },

  // --- particles (ao channel carries fade/alpha via uAOAffectsAlpha)
  spark: { map: 'grunge', tint: [1.0, 0.7, 0.35], emissive: [1.0, 0.62, 0.22], emissiveStrength: 9.0, roughMul: 1.0, metalMul: 0.0, normalStrength: 0.0, blend: 'add', aoAffectsAlpha: true, noCull: true, noShadow: true },
  muzzle: { map: 'grunge', tint: [1.0, 0.85, 0.6], emissive: [1.0, 0.72, 0.38], emissiveStrength: 16.0, roughMul: 1.0, metalMul: 0.0, normalStrength: 0.0, blend: 'add', aoAffectsAlpha: true, noCull: true, noShadow: true },
  rain: { map: 'grunge', tint: [0.8, 0.9, 1.0], emissive: [0.62, 0.78, 1.0], emissiveStrength: 2.6, roughMul: 1.0, metalMul: 0.0, normalStrength: 0.0, blend: 'add', aoAffectsAlpha: true, noCull: true, noShadow: true },
  dust: { map: 'grunge', tint: [0.85, 0.92, 1.0], emissive: [0.75, 0.88, 1.0], emissiveStrength: 3.4, roughMul: 1.0, metalMul: 0.0, normalStrength: 0.0, blend: 'add', aoAffectsAlpha: true, noCull: true, noShadow: true },
  medkit_white: { map: 'grunge', tint: [0.92, 0.94, 0.92], roughMul: 0.8, metalMul: 0.0, normalStrength: 0.6 },
  medkit_red: { map: 'grunge', tint: [0.85, 0.1, 0.08], emissive: [1.0, 0.12, 0.08], emissiveStrength: 0.9, roughMul: 0.8, metalMul: 0.0, normalStrength: 0.4 },
  ammo_olive: { map: 'metal_panel_dark', tint: [0.70, 0.8, 0.5], roughMul: 1.1, metalMul: 0.3, normalStrength: 0.8 },
  casing: { map: 'grunge', tint: [0.85, 0.62, 0.28], roughMul: 0.45, metalMul: 0.8, normalStrength: 0.2, noShadow: true, noCull: true },
  steam: { map: 'grunge', tint: [0.62, 0.66, 0.7], roughMul: 1.0, metalMul: 0.0, normalStrength: 0.0, opacity: 0.30, blend: 'alpha', aoAffectsAlpha: true, noCull: true, noShadow: true },
  smoke: { map: 'grunge', tint: [0.32, 0.32, 0.33], roughMul: 1.0, metalMul: 0.0, normalStrength: 0.0, opacity: 0.42, blend: 'alpha', aoAffectsAlpha: true, noCull: true, noShadow: true },
  tracer: { map: 'grunge', tint: [1.0, 0.8, 0.5], emissive: [1.0, 0.72, 0.35], emissiveStrength: 12.0, roughMul: 1.0, metalMul: 0.0, normalStrength: 0.0, blend: 'add', aoAffectsAlpha: true, noCull: true, noShadow: true },
  drone_shot: { map: 'grunge', tint: [1.0, 0.3, 0.2], emissive: [1.0, 0.2, 0.1], emissiveStrength: 10.0, roughMul: 1.0, metalMul: 0.0, normalStrength: 0.0, blend: 'add', aoAffectsAlpha: true, noCull: true, noShadow: true },
};
