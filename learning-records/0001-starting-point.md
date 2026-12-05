# Starting point: FEM basics and Python, no Rust, no ccx internals

The learner started ccx-rs but has not read its code or ccx's source. They know FEM basics (stiffness assembly, solving K u = f, boundary conditions) and are an experienced Python developer. They know no Rust. So teach Rust only at reading level, mapped to Python. Never re-teach basic FEM theory; spend the effort on how the two programs implement it.

**Implications**: the course goals are FEM internals plus judging ccx-rs quality against ccx (see [[MISSION.md]]), so every lesson pairs a ccx snippet with ccx-rs and adds rows to the better/worse ledger.
