# Database Management & Warehousing — Quick Study Plan (GATE DA · Feb 2027)

Target exam window: **2nd week of February 2027 (Feb 8–14, 2027)**  
Format: **Fast-track 7-week plan (Dec 22, 2026 – Feb 7, 2027) + light recall in Exam Week**  
Goal: Master every official GATE DA DBMS & Data Warehousing topic quickly, without spending time on out-of-scope GATE CS topics.

---

## 1. Scope & High-Yield Priorities

| Topic | Priority | What is actually tested |
| --- | --- | --- |
| **ER Model & Relational Mapping** | Medium–High | Cardinality (1:1, 1:N, M:N), participation (total/partial), weak entities, minimum number of tables required |
| **Relational Algebra & Tuple Calculus** | High | $\sigma, \pi, \bowtie, \div, \rho$, outer joins, equivalence of RA / TRC / SQL queries, "find all / none" division queries |
| **SQL** | Very High | `GROUP BY` / `HAVING`, nested & correlated subqueries, `EXISTS` / `NOT EXISTS`, `ALL` / `ANY`, `NULL` three-valued logic, `LEFT/RIGHT/FULL` joins, set ops (`UNION`, `INTERSECT`, `EXCEPT`) |
| **Functional Dependencies & Normal Forms** | Very High | Attribute closure, candidate keys, minimal/canonical cover, 1NF / 2NF / 3NF / BCNF tests, lossless-join & dependency-preserving decompositions |
| **Integrity Constraints** | Medium | Primary/foreign keys, `UNIQUE`, `CHECK`, `ON DELETE CASCADE / SET NULL / RESTRICT` |
| **File Organization & Indexing** | High | Unclustered vs clustered, sparse vs dense, primary/secondary/multilevel indexes, **B-tree & B+ tree** order/fan-out/node-key calculations, block access counts, static hashing basics |
| **Data Transformation** | Medium–High (DA-specific) | Min-max, Z-score, decimal scaling normalization; discretization/binning (equal-width, equal-depth); sampling (SRS, stratified, cluster); compression basics |
| **Data Warehouse Modeling** | Medium–High (DA-specific) | Star vs Snowflake vs Fact Constellation schemas, fact vs dimension tables, concept hierarchies, OLAP ops (roll-up, drill-down, slice, dice, pivot), measures (distributive, algebraic, holistic) |

> **Scope note:** Always cross-check the latest official exam brochure. Unlike GATE CS, **transactions, concurrency control (2PL/serializability), and recovery** are generally *not* part of the core GATE DA syllabus—deprioritize them unless you have extra time after finishing everything above.

---

## 2. Quick Sprint Timeline (Dec 22, 2026 – Feb 14, 2027)

Recommended pace: **30–45 min/day** alongside the [Math Study Plan](./FEB_2027_STUDY_PLAN.md) (`10m` concept/notes → `25m` PYQ & SQL tracing → `10m` error log).

| Week | Dates | Focus | Done When |
| --- | --- | --- | --- |
| **W1** | Dec 22 – Dec 28 | ER model, mapping to tables, integrity constraints, Relational Algebra (incl. division & outer joins) | Can reduce any ER diagram to minimum tables and translate RA $\leftrightarrow$ English |
| **W2** | Dec 29 – Jan 4 | Tuple Relational Calculus (TRC) + **SQL deep dive** (subqueries, `GROUP BY`, `HAVING`, `NULL`, `EXISTS`) | Solved 30+ GATE CS/DA SQL output & equivalence PYQs without running a DB |
| **W3** | Jan 5 – Jan 11 | FDs, attribute closure, candidate keys, canonical cover, 1NF/2NF/3NF/BCNF, lossless & dependency preservation | Can classify any relation's highest normal form and decompose to 3NF/BCNF cleanly |
| **W4** | Jan 12 – Jan 18 | File organization, indexing math, **B-tree vs B+ tree** order/height/block-count problems, hashing basics | Can compute B/B+ tree order $p$ from block/key/pointer sizes without formula slips |
| **W5** | Jan 19 – Jan 25 | **DA-specific:** data transformation (min-max, Z-score, discretization, sampling, compression) + Data Warehousing (Star/Snowflake, concept hierarchies, distributive/algebraic/holistic measures, OLAP ops) | Clear 1-page cheat sheet covering formulas, measure categories, and schema trade-offs |
| **W6** | Jan 26 – Feb 1 | Mixed PYQ sprint: all GATE DA DBMS PYQs + high-yield GATE CS SQL/RA/Normalization/B+ tree PYQs | Tracked & repaired every wrong answer on a fresh question |
| **W7** | Feb 2 – Feb 7 | Timed 30-min mixed DBMS/DW drills + formula sheet audit (B+ tree block math, `NULL` rules, normal forms) | Zero silly mistakes on closure, `COUNT(*)` vs `COUNT(col)`, or B+ tree leaf vs internal nodes |
| **Exam Week** | Feb 8 – Feb 14 | Light 15-min recall only: cheat sheet + top 10 traps below. No new topics. | Calm, fast recall |

---

## 3. Curated Free Resources

### Primary (pick one per topic—don't hoard!)
- **Video — GATE DA Specific:**
  - *Piyush Wairale* (YouTube) — Database Management & Warehousing playlist tailored specifically for GATE DA.
  - *NPTEL — Database Management Systems* (Prof. S. Sudarshan, IIT Bombay) — [nptel.ac.in](https://nptel.ac.in/) (use selectively for RA, SQL, Normalization, B+ trees).
- **Textbooks (reference only, read targeted chapters):**
  - *Database System Concepts* (Silberschatz, Korth, Sudarshan) — [db-book.com](https://www.db-book.com/) — Ch. 2 (Relational), Ch. 3–4 (SQL), Ch. 6 (ER), Ch. 7 (Normalization), Ch. 14 (Indexing/B+ trees).
  - *Data Mining: Concepts and Techniques* (Han, Kamber, Pei) — Chapters on Data Preprocessing (transformation, discretization, sampling, compression) and Data Warehousing & OLAP.
- **Interactive SQL & Indexing:**
  - *SQLBolt* — [sqlbolt.com](https://sqlbolt.com/) (quick 1-hour SQL syntax & join refresher).
  - *Use The Index, Luke* — [use-the-index-luke.com](https://use-the-index-luke.com/) (visual intuition for B-tree indexing).
  - *GeeksforGeeks GATE DA section* — [geeksforgeeks.org](https://www.geeksforgeeks.org/) (quick revision notes & worked examples).
- **Notes & Practice (PYQs):**
  - *NPTEL GATE Portal* — [gate.nptel.ac.in](https://gate.nptel.ac.in/) (topic-mapped lectures & practice).
  - *Community GATE DA repo* (`DS-AI-GATE/dsai-gate`) — [github.com/DS-AI-GATE/dsai-gate](https://github.com/DS-AI-GATE/dsai-gate) (notes, book links, subject roadmaps).
  - *GATE Overflow* — [gateoverflow.in](https://gateoverflow.in/) (best source for GATE DA + GATE CS DBMS PYQs and peer-checked solutions).

---

## 4. Cheat Sheet — High-Yield Formulas

- **B-tree internal node** (order $p$, block size $B$, block pointer $P_b$, key $K$, record pointer $P_r$):
  $$p \cdot P_b + (p - 1)(K + P_r) \le B$$
- **B+ tree internal node** (no record pointers in internal nodes):
  $$p \cdot P_b + (p - 1)K \le B$$
- **B+ tree leaf node** ($p_{\text{leaf}}$ entries, one sibling block pointer $P_b$):
  $$p_{\text{leaf}}(K + P_r) + P_b \le B$$
- **Normal form quick test** for FD $X \to Y$ (non-trivial):
  - **BCNF:** $X$ is a superkey.
  - **3NF:** $X$ is a superkey **OR** every attribute in $Y - X$ is prime.
  - **2NF:** No non-prime attribute is partially dependent on any candidate key.
- **Min-Max normalization** to $[\text{new\_min}, \text{new\_max}]$:
  $$v' = \frac{v - \min_A}{\max_A - \min_A}(\text{new\_max} - \text{new\_min}) + \text{new\_min}$$
- **Z-score normalization:**
  $$v' = \frac{v - \mu_A}{\sigma_A}$$
- **OLAP measure types:**
  - *Distributive:* `COUNT`, `SUM`, `MIN`, `MAX` (can compute from sub-aggregates directly)
  - *Algebraic:* `AVG`, `STDDEV` (computed from a fixed number of distributive measures)
  - *Holistic:* `MEDIAN`, `MODE`, `RANK` (cannot be computed from bounded sub-aggregates alone)

---

## 5. Top 10 Exam Traps Checklist

- [ ] `COUNT(*)` counts `NULL` rows; `COUNT(col)` ignores `NULL`s; `SUM`/`AVG` ignore `NULL`s.
- [ ] `WHERE` filters rows *before* `GROUP BY`; `HAVING` filters groups *after* `GROUP BY`.
- [ ] `x NOT IN (1, 2, NULL)` evaluates to `UNKNOWN` (returns **0 rows**!).
- [ ] `A = NULL` is `UNKNOWN`, not `TRUE` — always use `IS NULL` / `IS NOT NULL`.
- [ ] Division operator $R \div S$ vs "at least one" join query.
- [ ] Every BCNF relation is 3NF, every binary relation ($2$ attributes) is always in BCNF.
- [ ] **3NF decomposition** is always lossless *and* dependency-preserving; **BCNF** is always lossless but *may lose* dependencies.
- [ ] Weak entity always has total participation in its identifying relationship and its PK = partial key + owner's PK.
- [ ] B-tree vs B+ tree: range queries & record pointers live only in leaves in B+ trees.
- [ ] Star schema = denormalized dimensions (faster reads); Snowflake schema = normalized dimensions (less redundancy, more joins).

---

## 6. Execution Rules

1. **Trace SQL by hand** on small 3–5 row sample tables (including `NULL`s and duplicates).
2. **Practice PYQs early:** after finishing a topic's notes, immediately solve 10–15 GATE CS/DA PYQs before moving on.
3. **Keep a 2-page error sheet:** log every wrong FD/closure step, B+ tree off-by-one, or SQL `NULL` mistake, and revisit it every Sunday.
