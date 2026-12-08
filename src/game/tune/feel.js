// The numbers of the system "feel" (camera and control faults measured on 20 Nov, and the screen's small rules):
// plain data, its numbers read from their one home, data/tune.json, where it carries them. Bands are from the driving sheet's game set and the melee sheet.
// A3: each number data/tune.json also carries is read from there, its one home (num); the rest stay here for now.
import { num } from '../data.js';
export const TUNE = {
  fightCameraMetres: 4.4, // band 3.5 to 5.0 (measured 5.2)
  cabCameraBackMetres: 5.8, // band 5 to 6.5 (measured 8.5)
  cabCameraUpMetres: 1.8, // band 1.6 to 2.0 (measured 3.4)
  cabCameraTargetHeightMetres: 1.35,
  // the driving study's camera (round 3): 62 degrees across at rest, a straight line up to 80.5 at 90 mph (68 at 30),
  // answering at 4 a second; the arm swings behind the car as a sprung arm (6.2 a second at speed, half that crawling)
  cabViewAcrossAtRestDegrees: num('feel.cab_view_across_at_rest_degrees'), // band 60 to 65
  cabViewAcrossAt30MphDegrees: num('feel.cab_view_across_at30_mph_degrees'), // (the name is kept: it is the width at the speed below, the study's 90 mph)
  cabViewWidensUpToMetresPerSecond: 40.2, // 90 mph
  cabViewEasesPerSecond: 4,
  cabArmSwingPerSecond: 6.2,
  cabArmSwingFullAtMetresPerSecond: 18,
  viewEasesPerSecond: 3,
  squeezedCameraRisesMetres: 2.4, // pulled in close on the street, the camera rises and looks down: his feet stay in frame
  squeezedCameraLooksDownMetres: 0.7,
  onFootViewUpDownDegrees: num('feel.on_foot_view_up_down_degrees'), // the street lens as built (his 86 degrees across at 16:9)
  // Tom no longer reverses his way in one frame while his body takes 0.28 s to turn: his pace falls while he turns
  turnSlowsAboveRadians: 1.2,
  turnSlowestShare: 0.12,
  subtitleClearsAfterRealSecondsAtMost: num('feel.subtitle_clears_after_real_seconds_at_most'), // a subtitle that never clears is cleared
  promptLiftsOverSubtitle: true,
  doorPromptWithinMetres: 2.2, // a door gives its prompt from anywhere in reach, not one exact spot
  hintAfterStandingStillRealSeconds: num('feel.hint_after_standing_still_real_seconds'),
  hintsNotTwoWithinRealSeconds: num('feel.hints_not_two_within_real_seconds'),
  nudgeAfterStandingAboutRealSeconds: num('feel.nudge_after_standing_about_real_seconds'),
  useKeyRestsAfterASceneRealSeconds: num('feel.use_key_rests_after_ascene_real_seconds'),
  firstHintAfterRealSeconds: num('feel.first_hint_after_real_seconds'),
  secondHintAfterRealSeconds: num('feel.second_hint_after_real_seconds'),
  arrivesAtXMetres: -44,
  arrivesAtZMetres: 55,
  arrivesFacingRadians: 1.45, // looking east, up the quay
  // the camera comes in front of a vehicle that would hide Tom or the cab (drive.js vehicleAt, player.js)
  cameraAndVehicles: {
    carRoofMetres: 1.8,
    busRoofMetres: 3.4,
    grownMetres: 0.15,
    carLengthMetres: 4.2,
    carWidthMetres: 1.7,
    cabHalfLengthMetres: 2.35,
    cabHalfWidthMetres: 1.0,
    armClearOfOwnCabMetres: 2.6, // the arm's first stretch is over the cab itself
  },
};
export const SCHEDULES = {};
export const PEOPLE = {};
