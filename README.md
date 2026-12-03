# Name the Final Boss

Entry for the make.fun bounty "Name the Final Boss".

## Run

    node main.ts

Reads candidate lines from `/input/candidates.txt` (or `MAKEFUN_INPUT_DIR`)
and writes the chosen line to `/output/line.txt`. Falls back to a built-in
pool of ten table-talk candidates when the input file is absent.
Deterministic: the same input always produces byte-identical output.
