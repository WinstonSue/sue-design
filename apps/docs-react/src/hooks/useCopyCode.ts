import { useEffect } from 'react'

async function copyToClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text)
  }
  catch {
    const element = document.createElement('textarea')
    element.value = text
    element.setAttribute('readonly', '')
    element.style.position = 'absolute'
    element.style.left = '-9999px'
    document.body.appendChild(element)
    element.select()
    document.execCommand('copy')
    document.body.removeChild(element)
  }
}

export function useCopyCode() {
  useEffect(() => {
    const timeoutIdMap = new WeakMap<HTMLElement, ReturnType<typeof setTimeout>>()
    const onClick = (e: MouseEvent) => {
      const el = e.target as HTMLElement
      if (!el.matches?.('div[class*="language-"] > button.copy'))
        return
      const parent = el.parentElement
      const sibling = el.nextElementSibling?.nextElementSibling
      if (!parent || !sibling)
        return

      const isShell = /language-(?:shellscript|shell|bash|sh|zsh)/.test(parent.className)
      const clone = sibling.cloneNode(true) as HTMLElement
      clone.querySelectorAll('.vp-copy-ignore, .diff.remove').forEach(node => node.remove())
      let text = clone.textContent || ''
      if (isShell)
        text = text.replace(/^ *(\$|>) /gm, '').trim()

      copyToClipboard(text).then(() => {
        el.classList.add('copied')
        clearTimeout(timeoutIdMap.get(el))
        const timeoutId = setTimeout(() => {
          el.classList.remove('copied')
          el.blur()
          timeoutIdMap.delete(el)
        }, 2000)
        timeoutIdMap.set(el, timeoutId)
      })
    }
    window.addEventListener('click', onClick)
    return () => window.removeEventListener('click', onClick)
  }, [])
}

export async function copyText(text: string) {
  await copyToClipboard(text)
}
