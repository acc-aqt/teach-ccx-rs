# Teaching notes

## Learner preferences (set 2026-12-05)
- Goals: FEM internals + judging/communicating quality. Not: writing Rust fluently.
- Sessions ~60 min: knowledge, then a hands-on lab, then a retrieval quiz.
- Show ccx as short annotated side-by-side Fortran/C snippets next to ccx-rs Rust.
- Code refs: GitHub permalinks pinned to a commit, plus a "what changed since" git command per lesson.

## Environment
- ccx-rs local clone for lessons: `sources/ccx-rs` (gitignored). The user's own dev clone is `../calculix-rust`; don't touch it.
- ccx source: `../CalculiX` (tag v2.24 = 57a4e71 on GitHub).
- ccx 2.24 binary: `~/micromamba/envs/calculix-bench/bin/ccx`.
- Rust: not installed for the user as of lesson 0001 (lesson step 1 installs it).

## Lesson pins
| Lesson | ccx-rs | ccx | Code covered |
| --- | --- | --- | --- |
| 0001 | 9341e56 | 57a4e71 | lib.rs, analysis.rs, elements/mod.rs, model.rs (ElementType) |

## Running threads
- Better/worse ledger (`reference/better-worse-ledger.html`): add or revise rows every lesson.
- Rust reading kit: add constructs only when a lesson's snippet needs them. Pending: lifetimes, traits (`dyn LinearSolver`).
- ccx-rs README says 57a4e71 is "newer than ccx 2.24", but GitHub tag v2.24 points at 57a4e71. Possible README inaccuracy; worth raising with the user.
- README says ccx gives ~1e11–1e12 for unconstrained models; on c3d8_single_cload without BCs it gave ~1e13–1e14.

## Candidate next lessons (pick by zone of proximal development after 0001 feedback)
1. Phase ③ deep dive: one C3D8 element stiffness (shape functions, Gauss points, B, D), `c3d8.rs` vs `e_c3d.f`.
2. Phase ②: DOF numbering and constraints (SPCs, *EQUATION). DofMap's elimination (TᵀKT) vs ccx's MPC handling.
3. Phase ④: sparse storage, ordering, Cholesky (faer vs SPOOLES).
4. Verification: how ccx-rs proves correctness (patch tests, convergence rates, ccx gates, waivers).
5. Phase ①: the deck reader and its strictness.
