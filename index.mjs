import { renderMarkdown } from 'marknative'
import { readFileSync, statSync } from 'fs'
import Table from 'cli-table3'

const results = []

async function benchmark(name, filePath) {
  if (global.gc) global.gc()  // Force GC (requires --expose-gc)
  await new Promise(resolve => setTimeout(resolve, 100))  // Wait for GC to complete

  const markdown = readFileSync(filePath, 'utf-8')
  const fileSize = (statSync(filePath).size / 1024).toFixed(2)

  const startTime = performance.now()

  const renderStart = performance.now()
  const pages = await renderMarkdown(markdown)
  const renderTime = performance.now() - renderStart

  const writeStart = performance.now()
  for (const [i, page] of pages.entries()) {
    await Bun.write(`img/${name}-page-${i + 1}.png`, page.data)
  }
  const writeTime = performance.now() - writeStart

  const totalTime = performance.now() - startTime
  const endMem = process.memoryUsage()

  results.push({
    name,
    fileSize,
    pages: pages.length,
    renderTime: renderTime.toFixed(2),
    writeTime: writeTime.toFixed(2),
    totalTime: totalTime.toFixed(2),
    heap: (endMem.heapUsed / 1024 / 1024).toFixed(2),
    rss: (endMem.rss / 1024 / 1024).toFixed(2)
  })
}

await benchmark('normal', 'test/normal.md')
await benchmark('long', 'test/long.md')
await benchmark('veryLong', 'test/verylong.md')

const table = new Table({
  head: ['Test', 'Size(KB)', 'Pages', 'Render(ms)', 'Write(ms)', 'Total(ms)', 'Heap(MB)', 'RSS(MB)']
})

results.forEach(r => {
  table.push([r.name, r.fileSize, r.pages, r.renderTime, r.writeTime, r.totalTime, r.heap, r.rss])
})

console.log('\n' + table.toString() + '\n')
