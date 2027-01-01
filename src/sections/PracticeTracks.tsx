import { useState, useMemo, useEffect, Fragment } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Network,
  Shield,
  FileText,
  ArrowUpRight,
  X,
  Copy,
  Check,
  Image as ImageIcon,
} from 'lucide-react'
import { trackColumns, getAllTrackItems, type TrackItem, type TrackKey } from '@data/tracks'
import { SectionLabel } from '@components/ui'
import { fadeUp, staggerContainer, EASE_OUT_EXPO } from '@utils/animations'

const trackIcons: Record<TrackKey, typeof Network> = {
  networking: Network,
  soc: Shield,
}

function renderInlineMarkdown(text: string): React.ReactNode[] {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g)
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      return (
        <code
          key={idx}
          className="font-mono text-[11.5px] px-1.5 py-0.5 rounded border border-[var(--border)] text-[var(--text-primary)]"
          style={{ background: 'var(--bg-elevated)' }}
        >
          {part.slice(1, -1)}
        </code>
      )
    }

    if (part.startsWith('**') && part.endsWith('**') && part.length >= 4) {
      return (
        <strong key={idx} className="font-semibold text-[var(--text-primary)]">
          {part.slice(2, -2)}
        </strong>
      )
    }

    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (linkMatch && linkMatch[1] && linkMatch[2]) {
      return (
        <a
          key={idx}
          href={linkMatch[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[var(--accent)] hover:underline inline-flex items-center gap-0.5"
        >
          <span>{linkMatch[1]}</span>
          <ArrowUpRight size={11} />
        </a>
      )
    }

    return <Fragment key={idx}>{part}</Fragment>
  })
}

function MarkdownViewer({ content }: { content: string }) {
  const blocks = useMemo(() => {
    const lines = content.replace(/\r\n/g, '\n').split('\n')
    const parsed: Array<
      | { type: 'heading'; level: 1 | 2 | 3; text: string }
      | { type: 'code'; lang: string; code: string }
      | { type: 'list'; ordered: boolean; items: string[] }
      | { type: 'paragraph'; text: string }
    > = []

    let i = 0
    while (i < lines.length) {
      const line = lines[i] ?? ''
      const trimmed = line.trim()

      if (!trimmed) {
        i += 1
        continue
      }

      if (trimmed.startsWith('```')) {
        const lang = trimmed.slice(3).trim()
        const codeLines: string[] = []
        i += 1
        while (i < lines.length && !(lines[i] ?? '').trim().startsWith('```')) {
          codeLines.push(lines[i] ?? '')
          i += 1
        }
        i += 1
        parsed.push({ type: 'code', lang, code: codeLines.join('\n') })
        continue
      }

      if (trimmed.startsWith('### ')) {
        parsed.push({ type: 'heading', level: 3, text: trimmed.slice(4) })
        i += 1
        continue
      }
      if (trimmed.startsWith('## ')) {
        parsed.push({ type: 'heading', level: 2, text: trimmed.slice(3) })
        i += 1
        continue
      }
      if (trimmed.startsWith('# ')) {
        parsed.push({ type: 'heading', level: 1, text: trimmed.slice(2) })
        i += 1
        continue
      }

      if (/^[-*]\s+/.test(trimmed)) {
        const items: string[] = []
        while (i < lines.length && /^[-*]\s+/.test((lines[i] ?? '').trim())) {
          items.push((lines[i] ?? '').trim().replace(/^[-*]\s+/, ''))
          i += 1
        }
        parsed.push({ type: 'list', ordered: false, items })
        continue
      }

      if (/^\d+\.\s+/.test(trimmed)) {
        const items: string[] = []
        while (i < lines.length && /^\d+\.\s+/.test((lines[i] ?? '').trim())) {
          items.push((lines[i] ?? '').trim().replace(/^\d+\.\s+/, ''))
          i += 1
        }
        parsed.push({ type: 'list', ordered: true, items })
        continue
      }

      const paraLines: string[] = [trimmed]
      i += 1
      while (i < lines.length) {
        const nextTrim = (lines[i] ?? '').trim()
        if (
          !nextTrim ||
          nextTrim.startsWith('#') ||
          nextTrim.startsWith('```') ||
          /^[-*]\s+/.test(nextTrim) ||
          /^\d+\.\s+/.test(nextTrim)
        ) {
          break
        }
        paraLines.push(nextTrim)
        i += 1
      }
      parsed.push({ type: 'paragraph', text: paraLines.join(' ') })
    }

    return parsed
  }, [content])

  return (
    <div className="space-y-3 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
      {blocks.map((block, idx) => {
        if (block.type === 'heading') {
          const Tag = block.level === 1 ? 'h3' : block.level === 2 ? 'h4' : 'h5'
          const cls =
            block.level === 1
              ? 'font-display font-bold text-base sm:text-lg text-[var(--text-primary)] pt-1'
              : block.level === 2
                ? 'font-display font-bold text-sm sm:text-base text-[var(--text-primary)] pt-1'
                : 'font-mono font-semibold text-xs uppercase tracking-wider text-[var(--accent)] pt-0.5'
          return (
            <Tag key={idx} className={cls}>
              {renderInlineMarkdown(block.text)}
            </Tag>
          )
        }

        if (block.type === 'code') {
          return (
            <div
              key={idx}
              className="rounded-xl border border-[var(--border)] overflow-hidden"
              style={{ background: 'var(--bg-elevated)' }}
            >
              {block.lang && (
                <div className="px-3 py-1 border-b border-[var(--border-subtle)] font-mono text-[10px] uppercase tracking-wider text-[var(--text-tertiary)]">
                  {block.lang}
                </div>
              )}
              <pre className="p-3 overflow-x-auto font-mono text-[11.5px] leading-relaxed text-[var(--text-primary)]">
                <code>{block.code}</code>
              </pre>
            </div>
          )
        }

        if (block.type === 'list') {
          const ListTag = block.ordered ? 'ol' : 'ul'
          return (
            <ListTag
              key={idx}
              className={`space-y-1.5 pl-4 ${block.ordered ? 'list-decimal' : 'list-disc'} marker:text-[var(--accent)]`}
            >
              {block.items.map((item, liIdx) => (
                <li key={liIdx}>{renderInlineMarkdown(item)}</li>
              ))}
            </ListTag>
          )
        }

        return <p key={idx}>{renderInlineMarkdown(block.text)}</p>
      })}
    </div>
  )
}

export function PracticeTracks() {
  const allItems = useMemo(() => getAllTrackItems(), [])

  const [activeItem, setActiveItem] = useState<TrackItem | null>(null)
  const [activeImageIdx, setActiveImageIdx] = useState(0)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  useEffect(() => {
    if (!activeItem) {
      document.body.style.overflow = ''
      return
    }
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveItem(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeItem])

  const copyActiveContent = () => {
    if (!activeItem) return
    navigator.clipboard.writeText(activeItem.content)
    setCopiedId(activeItem.id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <>
      <section
        id="tracks"
        data-section="tracks"
        className="section-wrapper"
      >
        <div className="container-site">
          {/* ── Section Header ── */}
          <div className="section-header-spacing">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="max-w-2xl"
            >
              <SectionLabel className="mb-2">02 // Networking &amp; SOC Practice</SectionLabel>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)] leading-tight">
                Networking &amp; SOC Logs
              </h2>
            </motion.div>
          </div>

          {/* ── Clean Two-Column Layout: Networking (Left) | SOC (Right) ── */}
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 items-stretch"
            variants={staggerContainer(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-5% 0px' }}
          >
            {trackColumns.map((column) => {
              const ColumnIcon = trackIcons[column.key]
              const columnItems = allItems.filter((item) => item.track === column.key)

              return (
                <motion.div
                  key={column.key}
                  variants={fadeUp}
                  className="p-4 sm:p-5 rounded-[var(--radius-xl)] border border-[var(--border)] flex flex-col"
                  style={{
                    background: 'var(--bg-card)',
                    boxShadow: 'var(--shadow-sm)',
                  }}
                >
                  {/* Column Header */}
                  <div className="flex items-center justify-between gap-3 pb-3 mb-3.5 border-b border-[var(--border-subtle)]">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className="p-1.5 rounded-lg border border-[var(--border)] text-[var(--accent)] shrink-0"
                        style={{ background: 'var(--bg-elevated)' }}
                      >
                        <ColumnIcon size={15} />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display font-bold text-base text-[var(--text-primary)] leading-snug">
                          {column.title}
                        </h3>
                        <p className="text-xs text-[var(--text-tertiary)] truncate">
                          {column.subtitle}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Items List */}
                  {columnItems.length > 0 ? (
                    <div className="space-y-2.5">
                      {columnItems.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setActiveImageIdx(0)
                            setActiveItem(item)
                          }}
                          className="w-full p-3 rounded-[var(--radius-lg)] border border-[var(--border)] hover:border-[var(--accent-border)] flex items-center justify-between gap-3 text-left transition-colors cursor-pointer group/item"
                          style={{ background: 'var(--bg-elevated)' }}
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 font-display font-semibold text-xs sm:text-[13px] text-[var(--text-primary)] group-hover/item:text-[var(--accent)] transition-colors">
                              <FileText size={13} className="text-[var(--accent)] shrink-0" />
                              <span className="truncate">{item.title}</span>
                            </div>
                            <p className="text-[11.5px] text-[var(--text-secondary)] truncate mt-1">
                              {item.summary}
                            </p>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            {item.images && item.images.length > 0 && (
                              <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-[var(--text-tertiary)]">
                                <ImageIcon size={11} className="text-[var(--accent)]" />
                                <span>{item.images.length}</span>
                              </span>
                            )}
                            <ArrowUpRight
                              size={13}
                              className="text-[var(--text-tertiary)] group-hover/item:text-[var(--accent)]"
                            />
                          </div>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div
                      className="flex-1 min-h-[76px] px-4 py-5 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] flex items-center justify-center text-center"
                      style={{ background: 'var(--bg-elevated)' }}
                    >
                      <span className="text-xs text-[var(--text-tertiary)]">
                        {column.key === 'soc'
                          ? 'SOC labs & triage writeups will be added here.'
                          : 'Networking labs will be added here.'}
                      </span>
                    </div>
                  )}
                </motion.div>
              )
            })}
          </motion.div>

          {/* Section End Chapter Divider */}
          <div className="section-divider" />
        </div>
      </section>

      {/* ── Interactive Note & Screenshot Modal ── */}
      <AnimatePresence>
        {activeItem && (
          <div className="fixed inset-0 z-[95] flex items-center justify-center p-3 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.14 }}
              onClick={() => setActiveItem(null)}
              className="absolute inset-0"
              style={{ background: 'rgba(15, 23, 42, 0.55)' }}
            />

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
              role="dialog"
              aria-modal="true"
              aria-label={activeItem.title}
              className="relative z-10 w-full max-w-2xl max-h-[85vh] flex flex-col rounded-[var(--radius-xl)] border border-[var(--border-strong)] overflow-hidden"
              style={{
                background: 'var(--bg-card)',
                boxShadow: 'var(--shadow-lg)',
              }}
            >
              {/* Modal Header */}
              <div className="px-4 sm:px-6 py-4 border-b border-[var(--border)] flex items-start justify-between gap-4 shrink-0">
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)] font-semibold mb-1 truncate">
                    // {activeItem.track === 'networking' ? 'Networking' : 'SOC'}
                  </div>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-[var(--text-primary)] leading-snug">
                    {activeItem.title}
                  </h3>
                  {(activeItem.tags.length > 0 || activeItem.date) && (
                    <div className="flex flex-wrap items-center gap-1.5 mt-2">
                      {activeItem.date && (
                        <span className="font-mono text-[10.5px] text-[var(--text-tertiary)] mr-1">
                          {activeItem.date}
                        </span>
                      )}
                      {activeItem.tags.map((tag) => (
                        <span key={tag} className="tech-badge text-[10px]">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {activeItem.externalUrl && (
                    <a
                      href={activeItem.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-full border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                      style={{ background: 'var(--bg-elevated)' }}
                      title="Open external link"
                      aria-label="Open external resource"
                    >
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={copyActiveContent}
                    className="p-2 rounded-full border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
                    style={{ background: 'var(--bg-elevated)' }}
                    title="Copy note content"
                    aria-label="Copy content"
                  >
                    {copiedId === activeItem.id ? (
                      <Check size={14} style={{ color: 'var(--color-success)' }} />
                    ) : (
                      <Copy size={14} />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveItem(null)}
                    className="p-2 rounded-full border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
                    style={{ background: 'var(--bg-elevated)' }}
                    title="Close (Esc)"
                    aria-label="Close modal"
                  >
                    <X size={14} />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-5 select-text">
                <MarkdownViewer content={activeItem.content} />

                {activeItem.images && activeItem.images.length > 0 && (
                  <div className="space-y-2.5 pt-2 border-t border-[var(--border-subtle)]">
                    <div
                      className="rounded-xl border border-[var(--border)] overflow-hidden"
                      style={{ background: 'var(--bg-elevated)' }}
                    >
                      {activeItem.images.map((img, idx) => (
                        <img
                          key={img.src}
                          src={img.src}
                          alt={img.caption || `${activeItem.title} screenshot ${idx + 1}`}
                          decoding="async"
                          className={
                            idx === activeImageIdx
                              ? 'block w-full aspect-video object-contain'
                              : 'hidden'
                          }
                        />
                      ))}
                      {activeItem.images[activeImageIdx]?.caption && (
                        <div className="px-3 py-2 border-t border-[var(--border-subtle)] font-mono text-[10.5px] text-[var(--text-secondary)]">
                          {activeItem.images[activeImageIdx]?.caption}
                        </div>
                      )}
                    </div>

                    {activeItem.images.length > 1 && (
                      <div className="grid grid-cols-3 gap-2">
                        {activeItem.images.map((img, idx) => {
                          const isSelected = idx === activeImageIdx
                          return (
                            <button
                              key={img.src}
                              type="button"
                              onClick={() => setActiveImageIdx(idx)}
                              className={`rounded-lg border overflow-hidden cursor-pointer transition-opacity ${
                                isSelected
                                  ? 'border-[var(--accent)] ring-1 ring-[var(--accent)] opacity-100'
                                  : 'border-[var(--border)] opacity-70 hover:opacity-100'
                              }`}
                              style={{ background: 'var(--bg-elevated)' }}
                              aria-label={img.caption || `View screenshot ${idx + 1}`}
                            >
                              <img
                                src={img.src}
                                alt={img.caption || `Thumbnail ${idx + 1}`}
                                decoding="async"
                                className="w-full aspect-video object-cover"
                              />
                            </button>
                          )
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div
                className="px-4 sm:px-6 py-2.5 border-t border-[var(--border)] flex items-center justify-between font-mono text-[10.5px] text-[var(--text-tertiary)] shrink-0"
                style={{ background: 'var(--bg-elevated)' }}
              >
                <span className="truncate">{activeItem.filePath || 'src/data/tracks.ts'}</span>
                <span>ESC to close</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
