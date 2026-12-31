# What the speaking mouth is made of, and whose it is

| Part | From | Licence | In a sold game? |
| :-- | :-- | :-- | :-- |
| The man, his head and his movements | `exp/human-1` (google/GNM, GNM Head 3.0) | Apache 2.0 | yes, keep the notice |
| Rules for each sound, live listener, breath, head, brows, eyes | `page/`, written here | ours | yes |
| The learned net (`page/films.json`) | taught here on numbers read from 36 films of men talking, listed in `films/SOURCES.tsv` | films CC BY 2.0; only numbers were kept, no picture, sound or face | yes, name the sources in the credits |
| Ron's voice model (`page/ron-ear.json`) | taught here on this repository's own stand-in lines | stand-in only | to be taught again on the real voice |
| Second head | ICT-FaceKit, University of Southern California: its generic head, nobody in particular; read here, not in the branch | MIT | only a test; the game's own heads take its place |
| Letters on the page | Barlow, Barlow Semi Condensed | OFL 1.1 | not in the game |

Used while making it, nothing of it in the result: MediaPipe FaceLandmarker (Apache 2.0) to read the films; wav2vec2 base (MIT) to hear what is said in them; pocketsphinx (BSD) for the first guess at Ron's sounds; HeadAudio (MIT), tried as a way out of the sound and found worse than his own voice model; PyTorch (BSD), numpy, scipy, OpenCV, ffmpeg, Playwright and Chromium.

No voice was cloned, no likeness taken. Films of real men were looked at for comparison only; none is on the page or in the branch.
