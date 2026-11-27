// Paste this into the gesture block. landmarks has 21 points.
// x and y are each from 0 to 1. Smaller y is higher in the picture.
// 0 wrist. Tips: 4 thumb, 8 index, 12 middle, 16 ring, 20 pinky.
// Index knuckle is 5.

const PINCH_MAX_DISTANCE = 0.08; // thumb tip to index tip

// True when the index finger points up.
// Tip 8 is above knuckle 5, and above the other fingertips.
// The other fingers are not the driver. The index has to be the highest tip.
function isPointingUp(landmarks) {
  const indexTip = landmarks[8];
  const indexKnuckle = landmarks[5];
  const aboveKnuckle = indexTip.y < indexKnuckle.y;
  const aboveThumb = indexTip.y < landmarks[4].y;
  const aboveMiddle = indexTip.y < landmarks[12].y;
  const aboveRing = indexTip.y < landmarks[16].y;
  const abovePinky = indexTip.y < landmarks[20].y;
  return aboveKnuckle && aboveThumb && aboveMiddle && aboveRing && abovePinky;
}

// True when the index finger points down.
// Tip 8 is below knuckle 5, and lower than the middle, ring, and pinky.
function isPointingDown(landmarks) {
  const indexTip = landmarks[8];
  const indexKnuckle = landmarks[5];
  const belowKnuckle = indexTip.y > indexKnuckle.y;
  const belowMiddle = indexTip.y > landmarks[12].y;
  const belowRing = indexTip.y > landmarks[16].y;
  const belowPinky = indexTip.y > landmarks[20].y;
  return belowKnuckle && belowMiddle && belowRing && belowPinky;
}

// The room writes this body live.
// Thumb tip is 4. Index tip is 8. Distance under PINCH_MAX_DISTANCE.
function isPinch(landmarks) {
  return false;
}
