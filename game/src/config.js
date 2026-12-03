// HARBORLIGHT GRAND PRIX — central tuning table.
// Every physics constant the game runs on lives here, named in tire/grip/slip
// vocabulary, so one number can be changed and re-tested in a single lap.

export const CONFIG = {
  WIDTH: 1280,
  HEIGHT: 720,

  // Pseudo-3D road pipeline (segment projection method, rewritten in-house).
  segmentLength: 200,       // world units per road segment
  rumbleLength: 3,          // segments per rumble-strip colour band
  drawDistance: 220,        // segments drawn ahead of the camera
  cameraHeight: 1050,       // camera height above the road plane
  fieldOfView: 100,         // degrees; nitro widens it (see camera.js)
  centrifugal: 0.31,        // how hard a curve throws the car outward
  lanes: 3,

  // Player car base performance (before the garage upgrade tree is applied).
  maxSpeed: 12000,          // world units per second, about 240 km/h on the dial
  accelRate: 3000,          // throttle gain per second
  brakingRate: 9500,        // brake loss per second
  decelRate: 1200,          // coasting loss per second
  offRoadDecel: 8200,       // loss per second once the tyres leave the asphalt
  offRoadLimit: 2600,       // hard speed ceiling off road
  kmhPerUnit: 1 / 50,       // speedometer conversion

  // Tyre model (physics/tireModel.js, physics/grip.js, physics/drift.js).
  tireGripRoad: 6.4,        // lateral grip coefficient on asphalt
  tireGripGrass: 2.1,       // lateral grip on the harbour apron / grass
  tireGripWet: 4.6,         // lateral grip on a rain-soaked dock
  driftGripFactor: 0.34,    // grip multiplier while the handbrake drift is held
  driftChargeRate: 0.55,    // nitro charge earned per second of clean drift
  slipstreamGain: 0.06,     // top-speed bonus inside a rival's wake cone
  steeringResponse: 2.05,   // playerX travel per second at full speed

  // Nitro (physics/nitro.js): three-segment tank, drift and slipstream fed.
  nitroSegments: 3,
  nitroBoostAccel: 5200,
  nitroTopSpeedBonus: 2100,
  nitroDrainPerSecond: 0.34,

  // Race shape.
  defaultLaps: 3,
  fieldSize: 8,             // player plus seven named AI drivers
  rubberBandCap: 0.04,      // AI pace adjustment never exceeds plus/minus 4 percent

  // Timing guards.
  maxFrameDt: 0.05,         // a backgrounded tab can never teleport the car
  physicsSubsteps: 2,
};

export function cameraDepthFor(fovDegrees) {
  return 1 / Math.tan(((fovDegrees / 2) * Math.PI) / 180);
}
