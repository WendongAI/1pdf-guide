import { readFile, readdir, stat } from 'node:fs/promises'
import { dirname, extname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const ignoredDirectories = new Set(['.git', 'node_modules'])
const allowedExtensions = new Set([
  '',
  '.json',
  '.md',
  '.mjs',
  '.png',
  '.svg',
  '.yml',
  '.yaml',
])

async function walk(directory) {
  const entries = await readdir(directory)
  const files = []
  for (const entry of entries) {
    if (ignoredDirectories.has(entry)) continue
    const path = join(directory, entry)
    const info = await stat(path)
    if (info.isDirectory()) files.push(...(await walk(path)))
    else files.push(path)
  }
  return files
}

function fail(message) {
  console.error(`ERROR: ${message}`)
  process.exitCode = 1
}

const files = await walk(root)

for (const file of files) {
  const name = relative(root, file)
  if (!allowedExtensions.has(extname(file))) {
    fail(`Unexpected file type in documentation repository: ${name}`)
  }
}

const catalog = JSON.parse(await readFile(join(root, 'data/tools.json'), 'utf8'))
const tools = catalog.tools
if (!Array.isArray(tools)) fail('data/tools.json must contain a tools array')

const localCount = tools.filter((tool) => tool.kind === 'local').length
const aiCount = tools.filter((tool) => tool.kind === 'ai').length
if (catalog.totals.local !== localCount) fail('Local tool total does not match tools array')
if (catalog.totals.ai !== aiCount) fail('AI tool total does not match tools array')
if (catalog.totals.all !== tools.length) fail('Overall tool total does not match tools array')
if (tools.length !== 86) fail(`Expected 86 documented tools, found ${tools.length}`)

const slugs = new Set()
for (const tool of tools) {
  if (slugs.has(tool.slug)) fail(`Duplicate tool slug: ${tool.slug}`)
  slugs.add(tool.slug)
  if (tool.url !== `https://1pdf.best/${tool.slug}`) {
    fail(`Unexpected tool URL for ${tool.slug}`)
  }
}

const textFiles = files.filter((file) => ['.md', '.json', '.mjs', '.yml', '.yaml'].includes(extname(file)))
const forbiddenPatterns = [
  /sk-or-v1-[A-Za-z0-9_-]{16,}/,
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  /\/Volumes\/DKDISK/,
  /\/Users\/dk/,
  /\/var\/folders/,
]

for (const file of textFiles) {
  const content = await readFile(file, 'utf8')
  for (const pattern of forbiddenPatterns) {
    if (pattern.test(content)) {
      fail(`Potential private path or secret identifier in ${relative(root, file)}: ${pattern}`)
    }
  }
}

const markdownFiles = files.filter((file) => extname(file) === '.md')
const localLinkPattern = /\[[^\]]+\]\((?!https?:|mailto:|#)([^)#?]+)(?:#[^)]+)?\)/g
const localImagePattern = /<img\s+[^>]*src=["'](?!https?:|data:)([^"'#?]+)(?:[?#][^"']*)?["'][^>]*>/gi
for (const file of markdownFiles) {
  const content = await readFile(file, 'utf8')
  for (const match of content.matchAll(localLinkPattern)) {
    const target = resolve(dirname(file), decodeURIComponent(match[1]))
    try {
      await stat(target)
    } catch {
      fail(`Broken local link in ${relative(root, file)}: ${match[1]}`)
    }
  }
  for (const match of content.matchAll(localImagePattern)) {
    const target = resolve(dirname(file), decodeURIComponent(match[1]))
    try {
      await stat(target)
    } catch {
      fail(`Broken local image in ${relative(root, file)}: ${match[1]}`)
    }
  }
}

if (!process.exitCode) {
  console.log(`Validated ${tools.length} tools, ${markdownFiles.length} Markdown files, and ${files.length} repository files.`)
}
