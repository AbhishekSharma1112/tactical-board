export const FORMATIONS: Record<string, Role[][]> = {
  "4-4-2": [
    ["GK"],
    ["LB", "CB", "CB", "RB"],
    ["LM", "CM", "CM", "RM"],
    ["ST", "ST"],
  ],

  "4-4-2 (DM)": [
    ["GK"],
    ["LB", "CB", "CB", "RB"],
    ["DM", "DM"],
    ["LM", "RM"],
    ["ST", "ST"],
  ],

  "4-3-3": [
    ["GK"],
    ["LB", "CB", "CB", "RB"],
    ["DM"],
    ["CM", "CM"],
    ["LW", "RW"],
    ["ST"],
  ],

  "4-3-3 (False9)": [
    ["GK"],
    ["LB", "CB", "CB", "RB"],
    ["DM"],
    ["CM", "CM"],
    ["LW", "CF", "RW"],
  ],

  "4-1-2-1-2": [
    ["GK"],
    ["LB", "CB", "CB", "RB"],
    ["DM"],
    ["CM", "CM"],
    ["CAM"],
    ["ST", "ST"],
  ],

  "4-1-2-1-2 (Wide)": [
    ["GK"],
    ["LB", "CB", "CB", "RB"],
    ["DM"],
    ["LM", "RM"],
    ["CAM"],
    ["ST", "ST"],
  ],

  "4-2-3-1": [
    ["GK"],
    ["LB", "CB", "CB", "RB"],
    ["DM", "DM"],
    ["LM", "CAM", "RM"],
    ["ST"],
  ],

  "4-2-3-1 (Narrow)": [
    ["GK"],
    ["LB", "CB", "CB", "RB"],
    ["DM", "DM"],
    ["CAM", "CAM", "CAM"],
    ["ST"],
  ],

  "4-5-1": [
    ["GK"],
    ["LB", "CB", "CB", "RB"],
    ["LM", "CM", "CM", "CM", "RM"],
    ["ST"],
  ],

  "4-1-4-1": [
    ["GK"],
    ["LB", "CB", "CB", "RB"],
    ["DM"],
    ["LM", "CM", "CM", "RM"],
    ["ST"],
  ],

  "4-3-2-1": [
    ["GK"],
    ["LB", "CB", "CB", "RB"],
    ["DM"],
    ["CM", "CM"],
    ["CAM", "CAM"],
    ["ST"],
  ],

  "3-5-2 (wide)": [
    ["GK"],
    ["CB", "CB", "CB"],
    ["LWB", "DM", "RWB"],
    ["CM", "CM"],
    ["ST", "ST"],
  ],

  "3-5-2 (diamond)": [
    ["GK"],
    ["CB", "CB", "CB"],
    ["LWB", "DM", "RWB"],
    ["CM", "CM"],
    ["CAM"],
    ["ST", "ST"],
  ],

  "3-4-3": [
    ["GK"],
    ["CB", "CB", "CB"],
    ["LWB", "RWB"],
    ["CM", "CM"],
    ["LW", "ST", "RW"],
  ],

  "3-4-3 (DM)": [
    ["GK"],
    ["CB", "CB", "CB"],
    ["LWB", "DM", "DM", "RWB"],
    ["LW", "ST", "RW"],
  ],

  "3-4-1-2": [
    ["GK"],
    ["CB", "CB", "CB"],
    ["LWB", "DM", "DM", "RWB"],
    ["CAM"],
    ["ST", "ST"],
  ],

  "3-4-2-1": [
    ["GK"],
    ["CB", "CB", "CB"],
    ["LWB", "DM", "DM", "RWB"],
    ["CAM", "CAM"],
    ["ST"],
  ],
};

const ROLES = [
  "GK",
  "LB",
  "CB",
  "RB",
  "LWB",
  "RWB",
  "LM",
  "RM",
  "CM",
  "DM",
  "CAM",
  "ST",
  "CF",
  "LW",
  "RW",
] as const;
export type Role = (typeof ROLES)[number];
export const WIDE_ROLES = new Set([
  "RB",
  "LB",
  "LWB",
  "RWB",
  "LM",
  "RM",
  "RW",
  "LW",
]);

export const ROLE_DEPTH: Record<string, number> = {
  GK: 0.15,
  LB: 0.35,
  CB: 0.3,
  RB: 0.35,
  LWB: 0.5,
  RWB: 0.5,
  DM: 0.5,
  LM: 0.65,
  RM: 0.65,
  CM: 0.65,
  CAM: 0.75,
  ST: 0.9,
  CF: 0.8,
  LW: 0.8,
  RW: 0.8,
};

export const ROLE_WIDTH: Record<string, number> = {
  GK: 0.5,
  LB: 0.15,
  RB: 0.85,
  LWB: 0.15,
  RWB: 0.85,
  LM: 0.2,
  RM: 0.8,
  LW: 0.2,
  RW: 0.8,
  CM: 0.5,
  DM: 0.5,
  CAM: 0.5,
  ST: 0.5,
  CF: 0.5,
};
