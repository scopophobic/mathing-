# Artificial Intelligence — Quick Study Plan (GATE DA · Feb 2027)

Target exam window: **2nd week of February 2027 (Feb 8–14, 2027)**  
Format: **Fast-track 7-week plan (Dec 22, 2026 – Feb 7, 2027) + light recall in Exam Week**  
Goal: Score high on AI—it is one of the **shortest, highest-ROI sections** of GATE DA when mastered systematically (Search + Logic + Reasoning Under Uncertainty).

---

## 1. Scope & High-Yield Priorities

| Area | Topic | Priority | What is actually tested |
| --- | --- | --- | --- |
| **Search** | Uninformed Search | High | BFS, DFS, Depth-Limited Search, Iterative Deepening (IDS), Uniform Cost Search (UCS): completeness, optimality, time & space complexity |
| **Search** | Informed Search | Very High | Greedy Best-First Search, **A\*** search ($f(n) = g(n) + h(n)$), heuristic **admissibility** vs **consistency (monotonicity)**, dominance, tree vs graph search optimality |
| **Search** | Adversarial Search | Very High | **Minimax** value propagation, **Alpha–Beta pruning** (exact pruned nodes & left-to-right vs right-to-left ordering), best-case branching factor $O(b^{m/2})$ |
| **Logic** | Propositional Logic | High | Truth tables, equivalence, tautology/satisfiability/validity, entailment ($\models$) vs derivation ($\vdash$), CNF conversion, modus ponens, resolution refutation |
| **Logic** | Predicate (First-Order) Logic | High | Quantifiers ($\forall, \exists$), translating English $\leftrightarrow$ FOL, scope & negation rules, unification/MGU, Skolemization basics, FOL resolution |
| **Uncertainty** | Conditional Independence & Bayesian Networks | Very High | Joint distribution factorization $\prod P(X_i \mid \text{Pa}(X_i))$, parameter counting, **d-separation** (chain, fork, collider / v-structure), Markov blanket |
| **Uncertainty** | Exact Inference (Variable Elimination) | High | Computing posterior $P(Q \mid e)$ by summing out hidden variables, factor multiplication & marginalization, choosing elimination order (treewidth intuition) |
| **Uncertainty** | Approximate Inference (Sampling) | High | Prior sampling, **Rejection sampling**, **Likelihood weighting**, **Gibbs sampling** (Markov blanket conditional & burn-in) |

---

## 2. Quick Sprint Timeline (Dec 22, 2026 – Feb 14, 2027)

Recommended pace: **30–40 min/day** alongside the [Math Study Plan](./FEB_2027_STUDY_PLAN.md) (`12m` concept/lecture → `20m` dry-run traces & PYQs → `8m` trap log).

| Week | Dates | Focus | Done When |
| --- | --- | --- | --- |
| **W1** | Dec 22 – Dec 28 | Uninformed search (BFS, DFS, IDS, UCS) — exact complexity table & completeness/optimality proofs | Can compare all 5 algorithms blind on completeness, optimality, time, space |
| **W2** | Dec 29 – Jan 4 | Informed search (**GBFS & A\***) — trace open/closed lists, check admissibility & consistency, prove graph-search optimality | Can dry-run A* step-by-step on a weighted graph and test whether $h$ is consistent |
| **W3** | Jan 5 – Jan 11 | Adversarial search (**Minimax & Alpha–Beta pruning**) | Can accurately mark every pruned branch and compute root value under both L→R and R→L orders |
| **W4** | Jan 12 – Jan 18 | **Propositional & Predicate Logic** (translations, CNF, unification, resolution refutation) | Can translate tricky English statements ("only", "exactly one", "no") into FOL and check entailment |
| **W5** | Jan 19 – Jan 25 | **Bayesian Networks & d-separation** (factorization, parameter count, chain/fork/collider, Markov blanket) | Can answer any independence query $X \perp Y \mid Z$ on a 6–8 node DAG in under 45 seconds |
| **W6** | Jan 26 – Feb 1 | **Variable Elimination + Sampling** (prior, rejection, likelihood weighting, Gibbs) + all GATE DA AI PYQs | Can run a 3-node VE calculation and compute a likelihood weight by hand |
| **W7** | Feb 2 – Feb 7 | Timed 30-min mixed AI drills (search traces + d-separation + logic traps) + 1-page cheat sheet audit | Zero confusion on collider conditioning, consistency vs admissibility, or $\alpha$/$\beta$ cutoffs |
| **Exam Week** | Feb 8 – Feb 14 | Light 15-min recall only: cheat sheet + top 10 traps below. No new topics. | Fast, accurate dry-runs |

---

## 3. Curated Free Resources

### Primary (pick one per topic—stay focused!)
- **Video + Notes (Gold Standard):**
  - *UC Berkeley CS188 — Introduction to Artificial Intelligence* — [inst.eecs.berkeley.edu/~cs188](https://inst.eecs.berkeley.edu/~cs188/) (world-class lectures & notes on Search, Adversarial Search, Bayesian Networks, VE, Sampling).
  - *NPTEL — AI: Search Methods for Problem Solving / Artificial Intelligence* (Prof. Deepak Khemani, IIT Madras) — [nptel.ac.in](https://nptel.ac.in/).
- **Textbook (Canonical Reference):**
  - *Artificial Intelligence: A Modern Approach (AIMA, 4th Ed.)* — [aima.cs.berkeley.edu](https://aima.cs.berkeley.edu/) — Ch. 3 (Uninformed/Informed Search), Ch. 5 (Adversarial Search), Ch. 7–9 (Propositional & First-Order Logic), Ch. 12–13 (Uncertainty, Bayes Nets, VE, Sampling).
- **Topic-Mapped Practice & PYQs:**
  - *NPTEL GATE Portal* — [gate.nptel.ac.in](https://gate.nptel.ac.in/) (direct GATE DA topic mapping).
  - *Community GATE DA repo* (`DS-AI-GATE/dsai-gate`) — [github.com/DS-AI-GATE/dsai-gate](https://github.com/DS-AI-GATE/dsai-gate) (curated notes & roadmaps).
  - *GATE Overflow* — [gateoverflow.in](https://gateoverflow.in/) (GATE DA AI PYQs + classic GATE CS Logic/Search questions with peer-verified answers).

---

## 4. Cheat Sheet — High-Yield Rules & Formulas

### Search Complexity ($b$: branching factor, $d$: shallowest goal depth, $m$: max depth, $C^*$: optimal cost, $\epsilon$: min step cost)
| Algorithm | Complete? | Optimal? | Time | Space |
| --- | --- | --- | --- | --- |
| **BFS** | Yes (finite $b$) | Yes (unit cost) | $O(b^d)$ | $O(b^d)$ |
| **DFS** | No (cycles/infinite) | No | $O(b^m)$ | $O(bm)$ |
| **IDS** | Yes (finite $b$) | Yes (unit cost) | $O(b^d)$ | $O(bd)$ |
| **UCS** | Yes ($c \ge \epsilon > 0$) | Yes | $O(b^{1 + \lfloor C^*/\epsilon \rfloor})$ | $O(b^{1 + \lfloor C^*/\epsilon \rfloor})$ |
| **A\* (tree)** | Yes (if $h$ admissible) | Yes (if $h$ admissible) | Exponential (worst case) | Exponential |
| **A\* (graph)** | Yes | Yes (if $h$ consistent) | Exponential (worst case) | Exponential |

### A\* Heuristic Conditions
- **Admissible:** $0 \le h(n) \le h^*(n)$ for all $n$ (never overestimates true remaining cost $h^*(n)$).
- **Consistent (monotonic):** $h(n) \le c(n, a, n') + h(n')$ and $h(\text{goal}) = 0$.
- **Key implication:** Consistency $\implies$ Admissibility (for $h(\text{goal}) = 0$). **Converse is FALSE.**
- **Dominance:** If $h_2(n) \ge h_1(n)$ for all $n$ and both are admissible, $h_2$ dominates $h_1$ (expands fewer or equal nodes).

### Alpha–Beta Pruning
- **Cutoff rule:** Prune remaining children of a node whenever **$\alpha \ge \beta$**.
  - $\alpha$ = best (highest) value **MAX** can already guarantee along the path to root.
  - $\beta$ = best (lowest) value **MIN** can already guarantee along the path to root.

### Logic Quick Rules
- $A \to B \equiv \neg A \lor B$ (contrapositive: $\neg B \to \neg A$).
- $\neg(\forall x\, P(x)) \equiv \exists x\, \neg P(x)$, and $\neg(\exists x\, P(x)) \equiv \forall x\, \neg P(x)$.
- Entailment $\alpha \models \beta \iff (\alpha \land \neg \beta)$ is **unsatisfiable** (basis of resolution refutation).

### Bayesian Networks
- **Joint factorization:** $P(X_1, \dots, X_n) = \prod_{i=1}^n P(X_i \mid \text{Pa}(X_i))$.
- **d-separation triples** ($X$ — $Y$ — $Z$):
  - **Chain** ($X \to Y \to Z$) & **Fork** ($X \leftarrow Y \to Z$): **blocked** when $Y$ is **observed**.
  - **Collider / V-structure** ($X \to Y \leftarrow Z$): **blocked** when $Y$ and **all its descendants** are **unobserved**; **unblocked** if $Y$ or any descendant is observed!
- **Markov blanket of $X$:** $\text{Parents}(X) \cup \text{Children}(X) \cup \text{Co-parents}(X)$ (other parents of $X$'s children).
- **Likelihood weight:** For evidence $e$ and sample $x$, weight $w = \prod_{e_i \in e} P(e_i \mid \text{Pa}(e_i))$.

---

## 5. Top 10 Exam Traps Checklist

- [ ] **Admissible vs consistent:** A* **graph search** requires *consistency* to guarantee optimality (admissibility alone is enough only for *tree search*).
- [ ] **Heuristic $= 0$:** $h(n) = 0$ is admissible & consistent; A* simply degrades to UCS.
- [ ] **Max of admissible heuristics:** $h(n) = \max(h_1(n), h_2(n))$ is admissible and dominates both; $h_1 + h_2$ is usually *not* admissible.
- [ ] **Alpha–Beta pruning:** Changes the *number of nodes evaluated*, **never** the minimax value at the root.
- [ ] **Implication in FOL:** Universal quantifier $\forall$ pairs with **$\to$** (not $\land$); existential quantifier $\exists$ pairs with **$\land$** (not $\to$).
- [ ] **Order of quantifiers:** $\forall x \exists y\, L(x, y)$ ("everyone loves someone") $\neq \exists y \forall x\, L(x, y)$ ("someone is loved by everyone").
- [ ] **Collider trap in Bayes nets:** Observing a collider (or any descendant of it) **creates** dependence (explaining away!).
- [ ] **Markov blanket:** Don't forget **co-parents** (the other parents of a node's children).
- [ ] **Bayes net parameter count:** A binary node with $k$ binary parents needs **$2^k$** independent parameters (not $2^{k+1}$).
- [ ] **Rejection vs likelihood weighting:** Rejection sampling throws away samples inconsistent with evidence; likelihood weighting fixes evidence nodes and weights each sample.

---

## 6. Execution Rules

1. **Trace on paper, never just watch:** Manually draw A* priority queues, $\alpha/\beta$ annotations, and d-separation active paths.
2. **Pair Uncertainty with Probability:** Review conditional probability & Bayes' rule in [FEB_2027_STUDY_PLAN.md](./FEB_2027_STUDY_PLAN.md) right before Week 5.
3. **Prioritize speed + accuracy on MSQs:** AI has lots of "which statements are TRUE?" questions on complexity, d-separation, and heuristics—test each option against a minimal counterexample.
