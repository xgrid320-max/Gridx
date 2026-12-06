import * as THREE from "three";

/**
 * 7 waypoints — index i sits at scroll offset i/6 (see content.ts). Keep this
 * array's length equal to WAYPOINT_COUNT if you ever add/remove a room.
 *
 * 0 exterior plaza (wide view)   1 at the studio door   2 branding
 * 3 signage hall                 4 interior wing        5 print & apparel
 * 6 finale / contact
 */
const POSITION_WAYPOINTS: [number, number, number][] = [
  [0, 5.5, 16],
  [0, 2.2, -6],
  [0, 1.7, -18],
  [0, 1.7, -28],
  [0, 1.7, -38],
  [0, 1.7, -48],
  [0, 1.7, -58],
];

const LOOKAT_WAYPOINTS: [number, number, number][] = [
  [0, 2.5, -15],
  [0, 1.8, -9],
  [0, 1.7, -23],
  [0, 1.7, -33],
  [0, 1.7, -43],
  [0, 1.7, -53],
  [0, 1.7, -64],
];

export const positionCurve = new THREE.CatmullRomCurve3(
  POSITION_WAYPOINTS.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
  false,
  "catmullrom",
  0.3
);

export const lookAtCurve = new THREE.CatmullRomCurve3(
  LOOKAT_WAYPOINTS.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
  false,
  "catmullrom",
  0.3
);

/** z extremes of the walkthrough, used to size the corridor and the finale panel */
export const ROOM_Z = {
  plazaDoor: -8,
  finale: -58,
};
