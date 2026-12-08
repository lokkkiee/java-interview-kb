/**
 * 轻量 Markdown 渲染器（知识库答案专用子集）
 * 支持：围栏代码块、行内代码、粗体、无序列表、段落
 * 不引入完整 markdown-it / marked，保持零依赖。
 */

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function inline(text) {
  // 先转义，再处理行内标记，保证安全
  return escapeHtml(text)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
}

export function renderMarkdown(md) {
  if (!md) return ''
  const lines = String(md).split('\n')
  const html = []
  let inCode = false
  let codeLang = ''
  let codeBuffer = []
  let listOpen = false

  const flushList = () => {
    if (listOpen) {
      html.push('</ul>')
      listOpen = false
    }
  }

  for (const rawLine of lines) {
    const line = rawLine.trimEnd()

    // 围栏代码块
    const fence = line.match(/^```(\w*)/)
    if (fence) {
      if (inCode) {
        html.push(
          `<pre><code class="language-${codeLang || 'plaintext'}">${escapeHtml(
            codeBuffer.join('\n')
          )}</code></pre>`
        )
        codeBuffer = []
        codeLang = ''
        inCode = false
      } else {
        flushList()
        inCode = true
        codeLang = fence[1] || ''
      }
      continue
    }
    if (inCode) {
      codeBuffer.push(rawLine)
      continue
    }

    // 空行：结束列表
    if (!line.trim()) {
      flushList()
      continue
    }

    // 无序列表项
    const li = line.match(/^[-*]\s+(.*)$/)
    if (li) {
      if (!listOpen) {
        html.push('<ul>')
        listOpen = true
      }
      html.push(`<li>${inline(li[1])}</li>`)
      continue
    }

    flushList()
    html.push(`<p>${inline(line)}</p>`)
  }

  // 收尾：未闭合的代码块
  if (inCode && codeBuffer.length) {
    html.push(
      `<pre><code class="language-${codeLang || 'plaintext'}">${escapeHtml(
        codeBuffer.join('\n')
      )}</code></pre>`
    )
  }
  flushList()

  return html.join('\n')
}
