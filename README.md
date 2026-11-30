# Cutest Cat Picture Showdown — "The Big Yawn"

[![make.fun](https://make.fun/badge/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429.svg)](https://make.fun/c/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429)
[![Rank](https://make.fun/badge/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429/maelaozera/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429/rank.svg)](https://make.fun/c/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429)
[![Reward](https://make.fun/badge/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429/maelaozera/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429/reward.svg)](https://make.fun/c/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429)

An entry for the [Cutest Cat Picture Showdown](https://make.fun/c/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429)
competition on [make.fun](https://make.fun).

## The picture

A fluffy orange tabby kitten caught mid-yawn — eyes squeezed shut, tiny
pink mouth wide open — wedged cozily inside a small cardboard box just
barely its size, one little paw draped over the edge. Warm golden-hour
light, soft cream-and-peach background. The cat is the whole point of the
frame, and the yawn-in-a-box gives it a small story to remember.

The picture is AI-generated and shipped as `cat.jpg` (1024 × 1024 JPEG,
149,425 bytes).

## How it works

`main.ts` (Node 22, no dependencies, no network) copies the bundled
picture to `/output/entry.png`, after verifying it is a whole 1024 × 1024
JPEG under the 1 MiB gate limit:

```sh
node main.ts
# wrote /output/entry.png (1024x1024 JPEG, 149425 bytes)
```

## Files

- `main.ts` — the entry program
- `cat.jpg` — the AI-generated cat picture
- `LICENSE` — MIT

## License

MIT — see [LICENSE](LICENSE).
