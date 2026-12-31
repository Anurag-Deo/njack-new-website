# NJACK ML Fresher Roadmap

A phase-based path from Python to a first specialization. Finish a phase when you can do its checklist — not when a clock runs out.

| | |
|---|---|
| **Background** | Solid calc, linear algebra, and probability. New to coding. |
| **Pacing** | Phases, not a schedule. Go as fast or slow as the checklists allow. |
| **Too easy?** | Skip optionals. Prefer primary sources over guided walkthroughs (e.g. [d2l.ai](https://d2l.ai/) or CS231n assignments instead of the PyTorch blitz). Start later phases early. Phases are a **floor**, not a ceiling. |

## Path

![Roadmap: Python / NumPy / Math → Neural Networks → PyTorch, then NLP, Computer Vision, and Reinforcement Learning](path.svg)

```text
Python / NumPy / Math  →  Neural Networks  →  PyTorch
                                                │
                         ┌──────────────────────┼──────────────────────┐
                         ▼                      ▼                      ▼
                        NLP              Computer Vision     Reinforcement Learning
```

```mermaid
flowchart TD
    P1["Python / NumPy / Math"] --> P2["Neural Networks"] --> P3["PyTorch"]
    P3 --> NLP["NLP"]
    P3 --> CV["Computer Vision"]
    P3 --> RL["Reinforcement Learning"]
```

| Phase | Focus | Exit when you can… |
|---|---|---|
| 1 | Python, NumPy, math | Write vectorized NumPy; predict broadcasting |
| 2 | Neural nets | Explain + implement backprop; say what autograd automates |
| 3 | PyTorch | Train an MLP and a CNN; spot overfitting |
| 4 | NLP / CV / RL | Ship an independent project in one direction |

---

## Phase 1 — Python, NumPy, and Math

### Core

| Resource | What you get |
|---|---|
| [CS231n Python/NumPy tutorial](https://cs231n.github.io/python-numpy-tutorial/) | Short, ML-scoped: arrays, broadcasting, vectorized thinking. **Do the exercises.** |
| Google [ML Crash Course](https://developers.google.com/machine-learning/crash-course) | First 2 modules: data and ML models |

<details>
<summary>Optional Python (pick at most one)</summary>

Only if programming still feels shaky.

| Resource | Fit |
|---|---|
| [Py4e](https://www.py4e.com/) | Thorough, slow. Good if coding itself is the hard part. |
| [CS50P](https://cs50.harvard.edu/python) | Same depth, course-shaped, with problem sets. The certificate is a side benefit. |
| [Automate the Boring Stuff](https://automatetheboringstuff.com/) | Project-flavored. Better if you learn by building small useful things. |

</details>

<details>
<summary>Optional math refresh (rare, given the assumed background)</summary>

[3blue1brown](https://www.3blue1brown.com/) *Essence of Linear Algebra* and *Essence of Calculus* — bounded, visual, fast. Not full courses.

</details>

### You should be able to

- [ ] Write vectorized NumPy for basic array ops (no manual loops)
- [ ] Predict whether two array shapes broadcast

---

## Phase 2 — Neural Network Foundations

### Core

| Resource | What you get |
|---|---|
| [CMU classical ML](https://www.cs.cmu.edu/~ninamf/courses/601sp15/lectures.shtml) | Full course on ML fundamentals |
| [3blue1brown neural networks](https://www.3blue1brown.com/topics/neural-networks) | Visual model of a net and backprop |
| [Neural Networks and Deep Learning](http://neuralnetworksanddeeplearning.com/) (Nielsen), ch. 1–2 | Same ideas, more depth, with code. **Required now**, not just a reference. Later chapters are optional on a return pass. |
| [Karpathy micrograd](https://www.youtube.com/watch?v=VMj-3S1tku0) (Zero to Hero, **first video only**) | Implement backprop by hand, once. This is the step that matters most: after this, `.backward()` is not a mystery. |

> **Sequencing.** Micrograd needs real Python fluency (classes, recursion, closures) and is conceptually foundational. That is why it sits here — Phase 1 should already have built that fluency.

### You should be able to

- [ ] Explain a forward pass and a backward pass in your own words
- [ ] Implement backprop from scratch on a small computational graph
- [ ] Explain what autograd automates — concretely, not as a buzzword

---

## Phase 3 — Practical Deep Learning with PyTorch

### Core

| Resource | What you get |
|---|---|
| [PyTorch 60-Minute Blitz](https://docs.pytorch.org/tutorials/beginner/deep_learning_60min_blitz.html) | Tensors, autograd, `nn.Module`, optimizers |
| Cross-check | Reimplement Phase 1’s hand-rolled linear regression with `nn.Linear`. Matching results is how the framework stops being a black box. |
| First project | Train MNIST or FashionMNIST end to end: `torchvision` loading, small MLP, training loop, evaluation |
| [CS231n](https://cs231n.stanford.edu/) Module 1 | Image classification, loss, optimization. Reinforces Phases 1–2; skip if it feels redundant. |
| [CS231n](https://cs231n.stanford.edu/) Module 2 | CNN architectures, taught as lectures — not a paragraph. Don’t implement a CNN before this. |
| CNN project | Same MNIST / FashionMNIST classifier, now as a CNN, after Module 2 |
| Second project | CIFAR-10 CNN. Harder. Builds intuition for learning rate, batch size, and when a model is actually stuck. |
| Google [ML Crash Course](https://developers.google.com/machine-learning/crash-course) | Remaining modules |

### You should be able to

- [ ] Build, train, and evaluate a small feedforward net **and** a small CNN in PyTorch, independently
- [ ] Explain what convolution buys you over a fully connected layer, and why
- [ ] Spot overfitting on a train/val curve and name at least two fixes

---

## Phase 4 — Specialization

The path forks here. Pick a direction, or sample more than one.

```mermaid
flowchart TD
    P3["PyTorch ready"] --> NLP["NLP"]
    P3 --> CV["Computer Vision"]
    P3 --> RL["Reinforcement Learning"]

    NLP --> NLP1["Illustrated Transformer"]
    NLP1 --> NLP2["HuggingFace NLP course"]
    NLP2 --> NLP3["Karpathy Zero to Hero — rest of series"]

    CV --> CV1["CS231n — remaining modules"]
    CV1 --> CV2["YOLO / Ultralytics docs"]

    RL --> RL1["Classical / tabular RL"]
    RL1 --> RL2["Deep RL — Spinning Up"]
```

### NLP

| Resource | What you get |
|---|---|
| [The Illustrated Transformer](https://jalammar.github.io/illustrated-transformer/) | Standard first pass at attention and transformers |
| [HuggingFace NLP course](https://huggingface.co/learn/nlp-course) | Practical, library-level NLP once the architecture is clear |
| Rest of Karpathy’s Zero to Hero (makemore → from-scratch GPT) | Belongs **here**, not earlier. Needs transformer intuition. Much bigger commitment than micrograd. |

### Computer Vision

| Resource | What you get |
|---|---|
| Rest of [CS231n](https://cs231n.stanford.edu/) | Localization, detection, segmentation, generative models, plus whatever is current when you get there. Modules 1–2 are already done; this is the deeper half. |
| [YOLO / Ultralytics docs](https://docs.ultralytics.com/) | Good if you prefer documentation over lectures |

### Reinforcement Learning

| Resource | What you get |
|---|---|
| Classical / tabular RL | Bandits, MDPs, Q-learning on a small env ([Gymnasium](https://gymnasium.farama.org/) FrozenLake or a gridworld) |
| [Sutton & Barto, *Reinforcement Learning: An Introduction*](http://incompleteideas.net/book/the-book-2nd.html) | Canonical book. Same role as Nielsen earlier: a real book — dip into chapters, don’t read cover to cover first. |
| [David Silver’s RL course](https://www.davidsilver.uk/teaching/) | Same ground as lectures, if that format fits better |
| Deep RL (after Phase 3) | [OpenAI Spinning Up](https://spinningup.openai.com/) — bounded, code-first. DQN on CartPole is the natural first project (same role micrograd played earlier). |

### Shared references (any direction)

| Resource | How to use it |
|---|---|
| [d2l.ai](https://d2l.ai/) | Broad, thorough reference once you have intuition from the phases. Abstraction-heavy as a *first* intro — better here than earlier. |
| [fast.ai](https://course.fast.ai/) | Top-down: train strong models first, internals later. Opposite of this roadmap. Sample the philosophy; don’t treat it as the next step after Phases 1–3. |

### You should be able to

- [ ] Run a project in your chosen direction independently
- [ ] Form your own hypotheses about what to try next — not just follow a guided notebook
