// Presentation: sound (layer 5). A1 makes no sound, and a sound counts only when
// it really plays, so this file starts no audio: the harness's mix() reads the
// Web Audio graph and finds no sources (an owed sound plays nothing, STAGE-1-PROMPT
// heading 3). It is here so the presentation layer's shape is complete.
export function init() {
  // No audio sources in A1.
}
