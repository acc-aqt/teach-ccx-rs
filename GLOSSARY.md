# ccx-rs Glossary

Canonical terms for this course on ccx-rs and CalculiX ccx. Terms are added once the learner can use them correctly.

## Programs

**ccx**:
CalculiX CrunchiX, Guido Dhondt's finite element solver in Fortran and C. In this course, "ccx" means version 2.24 (commit `57a4e71`) unless stated otherwise.
_Avoid_: CalculiX (also names the CGX pre/post-processor)

**ccx-rs**:
The Rust reimplementation of ccx. It reads the same input decks and writes the same `.dat`/`.frd` files, for linear static analysis with solid elements.
_Avoid_: calculix-rust (old repo name)

## Input and output

**Input deck**:
The `.inp` text file of keyword cards (`*NODE`, `*STEP`, …) that defines a model and its steps.
_Avoid_: input file, model file

**Card**:
One keyword line (starting with `*`) plus its data lines.
_Avoid_: keyword block, command

## FEM (prior knowledge)

**DOF (degree of freedom)**:
One unknown displacement component at a node. Solid elements have 3 per node.

**Step**:
One analysis stage in a deck, between `*STEP` and `*END STEP`, with its own loads and boundary conditions.
