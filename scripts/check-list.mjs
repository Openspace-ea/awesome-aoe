#!/usr/bin/env node
/**
 * 校验 README.md 中的资源列表格式：
 * - 每个分类下至少有一条资源；
 * - 条目格式为 "- [名称](链接) - 中文说明。（官方 / 本组织 / 第三方）"；
 * - 链接不重复，且不含占位符或 TODO；
 * - README 中引用的本地文件存在。
 */
import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const readmePath = resolve(root, 'README.md')
const text = readFileSync(readmePath, 'utf8')

const errors = []
const warnings = []
const seenUrls = new Map()
const categoryCounts = {}
const META_SECTIONS = /^(目录|说明|许可证|License|社区与贡献)$/i

let currentCategory = null
let entryCount = 0

for (const [index, line] of text.split(/\r?\n/).entries()) {
  const lineNo = index + 1

  const heading = /^##\s+(.+?)\s*$/.exec(line)
  if (heading) {
    const name = heading[1]
    currentCategory = META_SECTIONS.test(name) ? null : name
    if (currentCategory) categoryCounts[currentCategory] = 0
    continue
  }

  // 避开目录中的锚点链接
  if (/^- \[[^\]]+\]\(#[^)]*\)/.test(line)) continue

  const entry = /^- \[([^\]]+)\]\(([^)]+)\) - (.+)$/.exec(line)
  if (entry) {
    const [, name, url, description] = entry
    // “社区与贡献”等说明性章节不按资源条目校验
    if (!currentCategory) continue
    entryCount += 1
    categoryCounts[currentCategory] += 1

    if (!/^https?:\/\//.test(url)) {
      errors.push(`第 ${lineNo} 行：链接需以 http(s):// 开头（${url}）`)
    }
    if (/(TODO|TBD|example\.com|placeholder)/i.test(url)) {
      errors.push(`第 ${lineNo} 行：链接包含占位符（${url}）`)
    }
    if (!/（(官方|本组织|第三方)）$/.test(description.trim())) {
      errors.push(`第 ${lineNo} 行：说明需以（官方 / 本组织 / 第三方）结尾（${name}）`)
    }
    if (seenUrls.has(url)) {
      errors.push(`第 ${lineNo} 行：链接与第 ${seenUrls.get(url)} 行重复（${url}）`)
    } else {
      seenUrls.set(url, lineNo)
    }
    if (description.trim().length > 160) {
      warnings.push(`第 ${lineNo} 行：说明偏长，建议控制在 80 字以内（${name}）`)
    }
  }

  if (/^##\s+/.test(line) === false && /^- \[/.test(line) && !entry) {
    errors.push(`第 ${lineNo} 行：列表条目格式不正确，应为 "- [名称](链接) - 说明。（属性）"`)
  }

  for (const match of line.matchAll(/\]\(([^)#]+)\)/g)) {
    const target = match[1]
    if (target.startsWith('http') || target.startsWith('mailto:')) continue
    if (target.startsWith('issues/') || target.includes('/issues/')) continue
    const filePath = resolve(root, target)
    if (!existsSync(filePath)) {
      errors.push(`第 ${lineNo} 行：本地链接目标不存在（${target}）`)
    }
  }
}

if (entryCount === 0) errors.push('README 中没有找到任何资源条目')
for (const [category, count] of Object.entries(categoryCounts)) {
  if (count === 0) errors.push(`分类「${category}」下没有资源条目`)
}

console.log(`检查完成：${entryCount} 条资源，${Object.keys(categoryCounts).length} 个分类`)
for (const [category, count] of Object.entries(categoryCounts)) {
  console.log(`  - ${category}: ${count}`)
}
for (const warning of warnings) console.warn(`[warn] ${warning}`)
if (errors.length > 0) {
  for (const error of errors) console.error(`[error] ${error}`)
  process.exit(1)
}
console.log('列表格式校验通过')
