# marknative-benchmark

Performance benchmark for [marknative](https://github.com/yourusername/marknative) - a Markdown to image renderer.

## Usage

```bash
bun --expose-gc index.mjs
```

## Benchmark Results

Tested on: macOS (Darwin 25.2.0)

| Test     | Size(KB) | Pages | Render(ms) | Write(ms) | Total(ms) | Heap(MB) | RSS(MB) |
|----------|----------|-------|------------|-----------|-----------|----------|---------|
| normal   | 1.00     | 1     | 268.70     | 0.51      | 269.21    | 5.30     | 192.27  |
| long     | 10.00    | 11    | 370.61     | 1.45      | 372.06    | 11.12    | 883.97  |
| veryLong | 100.00   | 87    | 2217.28    | 11.07     | 2228.35   | 51.84    | 864.86  |

### Metrics

- **Size(KB)**: Input Markdown file size
- **Pages**: Number of rendered pages (images)
- **Render(ms)**: Time to render Markdown to images
- **Write(ms)**: Time to write images to disk
- **Total(ms)**: Total execution time
- **Heap(MB)**: Heap memory usage
- **RSS(MB)**: Resident set size (total memory)

## Test Files

- `test/normal.md` - 1KB Markdown file
- `test/long.md` - 10KB Markdown file
- `test/verylong.md` - 100KB Markdown file

Generated images are saved to the `img/` directory.
