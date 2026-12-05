# ccx-rs from the inside: Resources

## Knowledge

### The two codebases (primary sources, pinned in lessons)
- [ccx-rs on GitHub](https://github.com/acc-aqt/ccx-rs), local read-only clone in `sources/ccx-rs` (gitignored)
  The subject. Use for: all ccx-rs claims; cite permalinks at a fixed commit.
- [ccx-rs README: "Migration status" and "Behaviour differences from ccx 2.24"](https://github.com/acc-aqt/ccx-rs/blob/main/README.md)
  Generated feature inventory plus a 12-row table of deliberate deviations. Use for: scope and better/worse rows. Verify claims by running them (lesson 0001 did).
- [ccx-rs bench/REPORT.md](https://github.com/acc-aqt/ccx-rs/blob/main/bench/REPORT.md)
  Accuracy vs analytical solutions, NAFEMS and ccx 2.24, plus performance. Use for: the verification and performance lessons.
- [ccx-rs docs/code-quality-report.md](https://github.com/acc-aqt/ccx-rs/blob/main/docs/code-quality-report.md)
  Agent-written survey of module boundaries and test quality. Use for: maintainability judgements (read critically, since it's self-assessment).
- [CalculiX source, Dhondtguido/CalculiX](https://github.com/Dhondtguido/CalculiX) (tag `v2.24` = commit `57a4e71`); local clone at `../CalculiX`
  The original. Use for: side-by-side snippets.

### ccx documentation
- [CalculiX CrunchiX User's Manual 2.24 (PDF)](https://www.dhondt.de/ccx_2.24.pdf) by Guido Dhondt ([LaTeX source](https://github.com/Dhondtguido/CalculiX/blob/57a4e718102da4af484911f9c3cd753849d454ab/doc/CalculiX.tex))
  §9 "Programming rules" (no commons, args by address, naming); §10 "Program structure" (linstatic, mafillsm, results, frd…); theory sections for elements. Use for: anything about how ccx is built and why.
- [Book: _The Finite Element Method for Three-Dimensional Thermomechanical Applications_, G. Dhondt (Wiley, 2004)](https://www.wiley.com/en-us/The+Finite+Element+Method+for+Three+Dimensional+Thermomechanical+Applications-p-9780470857526)
  The theory behind ccx, by its author. Use for: element formulations, constraints, nonlinear background, when the manual is too terse.
- [calculix.de](http://www.calculix.de/) / [dhondt.de](https://www.dhondt.de/)
  Official home pages; manuals for all versions.

### Rust (reading level)
- [The Rust Programming Language ("the Book")](https://doc.rust-lang.org/book/)
  The official introduction. Use for: ownership (ch. 4), enums/match (ch. 6), errors (ch. 9), traits (ch. 10).
- [Rust by Example](https://doc.rust-lang.org/rust-by-example/)
  Runnable snippets per construct. Use for: quick lookups while reading ccx-rs.
- [faer documentation (docs.rs, 0.24.4)](https://docs.rs/faer/0.24.4/faer/) and [faer user guide](https://faer.veganb.tw/)
  The linear-algebra crate ccx-rs uses for sparse Cholesky. Use for: the solver lesson.

## Wisdom (Communities)
- [CalculiX Discourse forum](https://calculix.discourse.group/)
  The active CalculiX user/developer community; Dhondt and long-time contributors post there. Use for: ccx behaviour questions, getting ccx experts' view on ccx-rs differences.
- [Rust Users Forum](https://users.rust-lang.org/)
  Friendly, well-moderated official forum. Use for: "is this idiomatic / why does Rust do X" questions.

## Gaps
- No good written account of *how ccx works internally* beyond manual §10 and the code itself; lessons fill this by reading routines directly.
- No independent review of ccx-rs (only its own reports). Consider posting on the CalculiX forum once the ledger is mature.
