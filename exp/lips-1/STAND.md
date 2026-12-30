# The docker's mouth: where it stands

Goal: he says six lines he was never fitted to (three made beforehand, three that come live) so that nobody looks at his mouth twice.

## Stands

- The six lines are chosen (`speech/lines.json`), with the lines the listener may practise on. The other takes of the test sentences are never used for fitting.
- `speech/words.py`: words to sounds, British where it matters.
- `speech/listen.py`: a small listener taught on the practice lines only. It says when each sound of a known sentence falls.

## Next

1. Mend the tongue, the moustache and the cheeks.
2. The live listener (pieces of 80 ms), the five ways of speaking, the ruler.
3. Learn from films, then films at 60 pictures a second, a critic, two rounds of judges.

## Commands

    HUMAN_WORK=... HUMAN_OUT=... exp/human-1/build/all.sh      # builds the man (17 minutes, see exp/human-1/HOW.md)
    python listen.py teach guess.json WAVS model.npz            # teaches the listener
    python listen.py prepared model.npz line.wav "The words."   # when each sound falls
