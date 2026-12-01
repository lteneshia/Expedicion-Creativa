function createCuboid(w, h, d, color, ox = 0, oy = 0, oz = 0) {
  const hw = w / 2, hh = h / 2, hd = d / 2;
  const v = [
    { x: -hw+ox, y: -hh+oy, z: -hd+oz }, { x: hw+ox, y: -hh+oy, z: -hd+oz },
    { x:  hw+ox, y:  hh+oy, z: -hd+oz }, { x: -hw+ox, y: hh+oy, z: -hd+oz },
    { x: -hw+ox, y: -hh+oy, z:  hd+oz }, { x: hw+ox, y: -hh+oy, z:  hd+oz },
    { x:  hw+ox, y:  hh+oy, z:  hd+oz }, { x: -hw+ox, y: hh+oy, z:  hd+oz }
  ];
  const quad = (a, b, c, e) => ({ pts: [v[a], v[b], v[c], v[e]], color });
  return [
    quad(0,1,2,3), quad(4,5,6,7), quad(0,1,5,4),
    quad(2,3,7,6), quad(0,3,7,4), quad(1,2,6,5)
  ];
}

function getPaleontologistMesh(t, hasCam) {
  const swing = Math.sin(t * 5) * 0.18;
  return [
    ...createCuboid(0.32, 0.85, 0.32, '#334155', -1.6, 0.42, 0.7 + swing),
    ...createCuboid(0.32, 0.85, 0.32, '#334155', -1.1, 0.42, 0.7 - swing),
    ...createCuboid(0.95, 1.05, 0.52, '#d97706', -1.35, 1.35, 0.7),
    ...createCuboid(0.62, 0.62, 0.62, '#8d5524', -1.35, 2.2, 0.7),
    ...createCuboid(1.25, 0.12, 1.25, '#78350f', -1.35, 2.55, 0.7),
    ...createCuboid(0.68, 0.34, 0.68, '#78350f', -1.35, 2.75, 0.7),
    ...(hasCam ? createCuboid(0.45, 0.32, 0.35, '#0f172a', -0.8, 1.55, 0.95) : [])
  ];
}

function getVolcanoMesh() {
  return [
    ...createCuboid(5.6, 1.3, 5.6, '#451a03', 2.2, 0.65, -3.2),
    ...createCuboid(4.0, 1.3, 4.0, '#5c2c16', 2.2, 1.95, -3.2),
    ...createCuboid(2.4, 1.2, 2.4, '#78350f', 2.2, 3.2, -3.2),
    ...createCuboid(1.5, 0.35, 1.5, '#ff5500', 2.2, 3.85, -3.2)
  ];
}

function getFossilMesh() {
  return [
    ...createCuboid(2.1, 0.45, 1.4, '#78350f', 0.4, 0.22, 0.8),
    ...createCuboid(0.22, 0.55, 0.95, '#f8fafc', -0.1, 0.65, 0.8),
    ...createCuboid(0.22, 0.55, 0.95, '#f8fafc', 0.35, 0.65, 0.8),
    ...createCuboid(0.65, 0.52, 0.72, '#f8fafc', 1.0, 0.72, 0.8)
  ];
}

function getTRexMesh(t) {
  const bounce = Math.abs(Math.sin(t * 4)) * 0.15;
  const jaw = Math.abs(Math.sin(t * 3.5)) * 0.2;
  return [
    ...createCuboid(0.5, 1.2, 0.55, '#166534', 2.5, 0.6, -0.3),
    ...createCuboid(0.5, 1.2, 0.55, '#166534', 3.3, 0.6, -0.3),
    ...createCuboid(1.35, 1.25, 2.1, '#15803d', 2.9, 1.75 + bounce, -0.3),
    ...createCuboid(0.65, 0.65, 1.9, '#166534', 2.9, 1.85 + bounce, -2.0),
    ...createCuboid(1.05, 0.8, 1.25, '#15803d', 2.9, 2.65 + bounce, 0.9),
    ...createCuboid(0.9, 0.28, 1.05, '#22c55e', 2.9, 2.1 - jaw + bounce, 0.85)
  ];
}
