# Mission: ccx-rs from the inside

## Why
I started ccx-rs, a Rust reimplementation of CalculiX ccx built mostly by an AI-agent software factory. I want to understand how it actually works as a finite element solver, and to be able to judge (and explain to others) where it is better or worse than Guido Dhondt's original. I don't want to take the agents' word for it.

## Success looks like
- For any phase of an analysis (read, number DOFs, assemble, solve, recover, write) I can point to the ccx-rs code and the ccx routine that does it, and explain the FEM behind it.
- I can read a ccx-rs module or an agent PR in Rust and follow what it computes.
- I can read a short ccx Fortran/C excerpt next to its ccx-rs counterpart and name the design differences.
- I can make an evidence-backed better/worse case for ccx-rs vs ccx 2.24: accuracy, robustness, performance, architecture, maintainability, scope.
- When ccx-rs changes, I can tell what a change means for the above.

## Constraints
- Experienced Python developer; knows FEM basics; no Rust; has never read ccx source or ccx-rs code.
- Sessions of about 60 minutes.
- ccx-rs keeps evolving during the course, so lessons pin commits and get revisited when the code moves.

## Out of scope
- Becoming a fluent Rust *writer* (reading is enough for now).
- ccx features ccx-rs doesn't implement (CFD, heat transfer, contact…), except as contrast.
- Operating the software factory itself (agents, GitHub Actions).
