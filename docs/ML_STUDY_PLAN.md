# Machine Learning — Quick Study Plan (GATE DA · Feb 2027)

Target exam window: **2nd week of February 2027 (Feb 8–14, 2027)**  
Format: **Fast-track 7-week plan (Dec 22, 2026 – Feb 7, 2027) + light recall in Exam Week**  
Goal: Master every official GATE DA ML topic with emphasis on **math derivations, assumptions, and hand-computable numericals** (GATE does not test library syntax).

---

## 1. Scope & High-Yield Priorities

| Area | Topic | Priority | What is actually tested |
| --- | --- | --- | --- |
| **Supervised** | Simple & Multiple Linear Regression, Ridge Regression | Very High | Closed-form $\hat{\beta}$, orthogonality of residuals, $R^2$, SSE/SST, effect of $\lambda$ on bias/variance & conditioning |
| **Supervised** | Logistic Regression | Very High | Sigmoid, log-odds, binary cross-entropy loss, convexity, decision boundary linearity, gradient update |
| **Supervised** | KNN & Naive Bayes | High | Distance metrics, $k$ effect on bias-variance, conditional independence assumption, Laplace smoothing, posterior argmax |
| **Supervised** | Linear Discriminant Analysis (LDA) | High | Gaussian class-conditional assumptions, shared covariance, Fisher criterion $S_B / S_W$, linear boundary vs QDA |
| **Supervised** | Support Vector Machines (SVM) | Very High | Margin $2/\|w\|$, hard vs soft margin ($C$), slack variables $\xi_i$, KKT / support vectors, kernel trick (RBF/poly validity via Mercer) |
| **Supervised** | Decision Trees | High | Entropy, Information Gain, Gini impurity, misclassification error, split calculations, overfitting & pruning |
| **Supervised** | Bias–Variance Trade-off & Cross-Validation | Very High | Decomposition $\text{Bias}^2 + \text{Var} + \sigma^2$, LOO-CV vs $k$-fold CV, train/val/test error curves, evaluation metrics (precision, recall, F1, ROC-AUC) |
| **Supervised** | MLP & Feed-Forward Neural Networks | High | Activation functions & derivatives (sigmoid, tanh, ReLU), parameter counts, forward pass, backprop chain rule, vanishing gradients |
| **Unsupervised** | K-Means & K-Medoids | High | Objective (WCSS/inertia), Lloyd's updates by hand, local minima, sensitivity to scale & outliers, initialization |
| **Unsupervised** | Hierarchical Clustering | Medium–High | Top-down vs bottom-up; single, complete, and average linkage; dendrogram cut height & chaining effect |
| **Unsupervised** | Dimensionality Reduction & PCA | Very High | Centering data, covariance matrix $\Sigma$, eigenvectors/eigenvalues, variance explained ratio, projection & reconstruction error |

---

## 2. Quick Sprint Timeline (Dec 22, 2026 – Feb 14, 2027)

Recommended pace: **45–60 min/day** alongside the [Math Study Plan](./FEB_2027_STUDY_PLAN.md) (`15m` derivation/intuition → `25m` hand-worked numericals & PYQs → `10m` misconception log).

| Week | Dates | Focus | Done When |
| --- | --- | --- | --- |
| **W1** | Dec 22 – Dec 28 | Linear & multiple regression, OLS normal equations, Ridge regression, $R^2$, residual properties | Can derive & compute $\hat{\beta}_{\text{OLS}}$, $\hat{\beta}_{\text{ridge}}$, and SSE on a tiny 3-point dataset |
| **W2** | Dec 29 – Jan 4 | Logistic regression, Naive Bayes, KNN, LDA (decision boundaries + assumptions comparison) | Can compute one gradient step for logistic loss, Naive Bayes posterior, and LDA boundary by hand |
| **W3** | Jan 5 – Jan 11 | **SVM** (hard/soft margin, dual, kernels, support vectors) + **Decision Trees** (entropy, IG, Gini) | Can solve a 2D SVM margin/support-vector problem and pick the optimal root split by hand |
| **W4** | Jan 12 – Jan 18 | Bias–variance trade-off, $k$-fold & LOO-CV, confusion-matrix metrics, **MLP / FFN** (forward + backprop + param counting) | Can trace 1 full backprop step and diagnose underfitting vs overfitting from learning curves |
| **W5** | Jan 19 – Jan 25 | **Unsupervised:** K-means / K-medoids, hierarchical clustering (single/complete/average), **PCA** (eigenvalues, explained variance, reconstruction error) | Can run 2 iterations of k-means, build a 4-point dendrogram, and compute 2D $\to$ 1D PCA by hand |
| **W6** | Jan 26 – Feb 1 | Mixed PYQ sprint: all GATE DA ML PYQs + targeted MSQ/NAT practice (model comparisons, parameter sensitivity) | Every missed conceptual trap logged & re-tested |
| **W7** | Feb 2 – Feb 7 | Timed 45-min mixed ML drills + 2-page formula & assumptions audit (regularization, kernels, PCA vs LDA) | Instant recall of formulas, loss functions, and assumption differences |
| **Exam Week** | Feb 8 – Feb 14 | Light 15-min recall only: cheat sheet + top 10 traps below. No new topics. | Sharp, unhurried execution |

---

## 3. Curated Free Resources

### Primary (pick one per topic—avoid binge-watching)
- **Textbook (Gold Standard — Free PDF):**
  - *An Introduction to Statistical Learning (ISLR, 2nd Ed.)* — [statlearning.com](https://www.statlearning.com/) — Ch. 2 (Bias-Variance), Ch. 3 (Linear Regression), Ch. 4 (Logistic, LDA, Naive Bayes, KNN), Ch. 5 (CV), Ch. 6 (Ridge), Ch. 8 (Trees), Ch. 9 (SVM), Ch. 12 (PCA & Clustering).
- **Deep / Math Reference (Free Online):**
  - *Stanford CS229 Course Notes* — [cs229.stanford.edu](https://cs229.stanford.edu/) (crisp derivations for regression, logistic, GDA/LDA, SVM, K-means, PCA).
  - *Deep Learning* (Goodfellow, Bengio, Courville) — [deeplearningbook.org](https://www.deeplearningbook.org/) — Ch. 6 only (Feed-forward networks & backprop).
- **Video Lectures:**
  - *NPTEL — Introduction to Machine Learning* (Prof. B. Ravindran, IIT Madras / Prof. Sudeshna Sarkar, IIT Kharagpur) — [nptel.ac.in](https://nptel.ac.in/).
  - *NPTEL GATE Portal* — [gate.nptel.ac.in](https://gate.nptel.ac.in/) (syllabus-mapped video segments).
- **Community Notes & PYQs:**
  - *Community GATE DA repo* (`DS-AI-GATE/dsai-gate`) — [github.com/DS-AI-GATE/dsai-gate](https://github.com/DS-AI-GATE/dsai-gate).
  - *GATE Overflow* — [gateoverflow.in](https://gateoverflow.in/) (official GATE DA ML PYQs + verified solutions).
  - *scikit-learn User Guide* — [scikit-learn.org/stable/user_guide.html](https://scikit-learn.org/stable/user_guide.html) (quick visual diagrams only—don't memorize API flags).

---

## 4. Cheat Sheet — High-Yield Formulas

- **OLS & Ridge Regression:**
  $$\hat{\beta}_{\text{OLS}} = (X^T X)^{-1} X^T y, \qquad \hat{\beta}_{\text{ridge}} = (X^T X + \lambda I)^{-1} X^T y$$
  *(Note: do not penalize the intercept term $\beta_0$.)*
- **Logistic Regression:**
  $$\sigma(z) = \frac{1}{1 + e^{-z}}, \qquad \sigma'(z) = \sigma(z)(1 - \sigma(z)), \qquad \mathcal{L} = -\frac{1}{n}\sum [y_i \log \hat{p}_i + (1-y_i)\log(1-\hat{p}_i)]$$
- **SVM Hard-Margin Objective & Margin:**
  $$\min_{w,b} \frac{1}{2}\|w\|^2 \quad \text{s.t. } y_i(w^T x_i + b) \ge 1, \qquad \text{Margin} = \frac{2}{\|w\|}$$
- **Decision Tree Impurity (class proportions $p_k$):**
  $$H = -\sum_k p_k \log_2 p_k, \qquad \text{Gini} = 1 - \sum_k p_k^2, \qquad \text{Error} = 1 - \max_k p_k$$
- **Bias–Variance Decomposition (squared error):**
  $$\mathbb{E}[(y - \hat{f}(x))^2] = \text{Bias}[\hat{f}(x)]^2 + \text{Var}[\hat{f}(x)] + \sigma^2$$
- **MLP Layer Parameter Count** (dense layer $n_{\text{in}} \to n_{\text{out}}$ with bias):
  $$\text{params} = n_{\text{out}} \cdot (n_{\text{in}} + 1)$$
- **PCA Explained Variance Ratio** (eigenvalues $\lambda_1 \ge \lambda_2 \ge \dots \ge \lambda_d$ of sample covariance $\Sigma$):
  $$\text{EVR}_k = \frac{\sum_{i=1}^k \lambda_i}{\sum_{i=1}^d \lambda_i}, \qquad \text{Reconstruction MSE} = \sum_{i=k+1}^d \lambda_i$$

---

## 5. Top 10 Exam Traps Checklist

- [ ] **PCA vs LDA:** PCA is *unsupervised* (maximizes variance); LDA is *supervised* (maximizes between-class / within-class scatter).
- [ ] **Feature scaling:** Required before **KNN, K-means, SVM, Ridge, PCA**; *not* required for **Decision Trees**.
- [ ] **KNN bias-variance:** Small $k$ = low bias, high variance (overfitting); large $k$ = high bias, low variance (underfitting).
- [ ] **SVM parameter $C$:** Large $C$ = fewer violations allowed (narrower margin, higher variance); small $C$ = wider margin (higher bias).
- [ ] **SVM support vectors:** Removing a *non*-support vector does **not** change the hyperplane or margin.
- [ ] **Ridge regression:** Shrinks weights toward zero (rarely exact zero) and always makes $X^T X + \lambda I$ invertible for $\lambda > 0$.
- [ ] **Logistic regression loss:** Binary cross-entropy is convex; MSE with sigmoid is *non-convex*.
- [ ] **K-means:** Always decreases WCSS per iteration and terminates in finite steps, but is **not** guaranteed to find the global optimum.
- [ ] **Single vs complete linkage:** Single linkage suffers from *chaining* (elongated clusters); complete linkage favors compact, spherical clusters.
- [ ] **Parameter count in neural nets:** Don't forget the bias term (+1 per neuron in each hidden and output layer).

---

## 6. Execution Rules

1. **Derive once, compute by hand twice:** Always verify you can execute the core update/formula on a 2–4 point dataset without a calculator beyond basic arithmetic.
2. **Tie back to Math:** Connect PCA $\leftrightarrow$ SVD/eigenvalues, Ridge $\leftrightarrow$ positive definite matrices, Naive Bayes $\leftrightarrow$ conditional probability, Logistic $\leftrightarrow$ chain rule in [FEB_2027_STUDY_PLAN.md](./FEB_2027_STUDY_PLAN.md).
3. **Practice MSQs carefully:** ML questions heavily test *which statements always hold*—check edge cases ($\lambda = 0$, $\lambda \to \infty$, linearly separable vs non-separable, tied distances, duplicate points).
