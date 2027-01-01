import { useState, useMemo, useEffect, Fragment } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Network,
  Shield,
  Folder,
  FolderOpen,
  ChevronDown,
  FileText,
  ArrowUpRight,
  X,
  Copy,
  Check,
  FolderPlus,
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
    <div className="space-y-3.5 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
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

  // Expand the first folder in each column by default so menus are immediately discoverable
  const [openFolders, setOpenFolders] = useState<Record<string, boolean>>({
    'networking:topologies': true,
    'soc:siem-dashboards': true,
  })
  const [activeItem, setActiveItem] = useState<TrackItem | null>(null)
  const [activeImageIdx, setActiveImageIdx] = useState(0)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const toggleFolder = (trackKey: TrackKey, folderId: string) => {
    const key = `${trackKey}:${folderId}`
    setOpenFolders((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  // Lock body scroll & bind Escape when viewer modal is open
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

  const activeFolderMeta = useMemo(() => {
    if (!activeItem) return null
    const col = trackColumns.find((c) => c.key === activeItem.track)
    const folder = col?.folders.find((f) => f.id === activeItem.folderId)
    return {
      trackTitle: col?.title ?? activeItem.track,
      folderName: folder?.name ?? activeItem.folderId,
    }
  }, [activeItem])

  return (
    <>
      <section
        id="tracks"
        data-section="tracks"
        className="section-wrapper"
      >
        <div className="container-site">
          {/* ── Section Header ── */}
          <div className="section-header-spacing flex flex-col md:flex-row md:items-end justify-between gap-4">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="max-w-2xl"
            >
              <SectionLabel className="mb-2">02 // Hands-On Tracks &amp; Study Folders</SectionLabel>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)] leading-tight">
                Networking &amp; SOC Workspace
              </h2>
              <p className="type-body-sm text-sm text-[var(--text-secondary)] mt-2 leading-relaxed">
                Organized folder menus for ongoing networking topologies, mini-projects, SIEM exercises, and learning notes.
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border)] font-mono text-[11px] text-[var(--text-secondary)] self-start md:self-auto"
              style={{ background: 'var(--bg-card)' }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
              <span>{trackColumns.reduce((acc, c) => acc + c.folders.length, 0)} Folders</span>
              <span className="text-[var(--border-strong)]">·</span>
              <span className="text-[var(--text-primary)] font-semibold">{allItems.length} Entries</span>
            </motion.div>
          </div>

          {/* ── Two-Column Layout: Networking (Left) | SOC Operations (Right) ── */}
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5"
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
                  className="p-4 sm:p-5 rounded-[var(--radius-xl)] border border-[var(--border)] flex flex-col justify-between"
                  style={{
                    background: 'var(--bg-card)',
                    boxShadow: 'var(--shadow-sm)',
                  }}
                >
                  <div>
                    {/* Column Header */}
                    <div className="flex items-start justify-between gap-3 pb-3.5 mb-3.5 border-b border-[var(--border-subtle)]">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <div
                          className="p-2 rounded-xl border border-[var(--border)] text-[var(--accent)] shrink-0 mt-0.5"
                          style={{ background: 'var(--bg-elevated)' }}
                        >
                          <ColumnIcon size={16} />
                        </div>
                        <div className="min-w-0">
                          <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[var(--accent)] font-semibold block">
                            // {column.index}
                          </span>
                          <h3 className="font-display font-bold text-base sm:text-lg text-[var(--text-primary)] leading-snug">
                            {column.title}
                          </h3>
                          <p className="text-xs text-[var(--text-secondary)] mt-0.5 leading-relaxed">
                            {column.subtitle}
                          </p>
                        </div>
                      </div>

                      <span
                        className="font-mono text-[10.5px] px-2.5 py-0.5 rounded-full border border-[var(--border)] text-[var(--text-tertiary)] shrink-0"
                        style={{ background: 'var(--bg-elevated)' }}
                      >
                        {columnItems.length} {columnItems.length === 1 ? 'item' : 'items'}
                      </span>
                    </div>

                    {/* Interactive Folder Menus */}
                    <div className="space-y-2.5">
                      {column.folders.map((folder) => {
                        const folderKey = `${column.key}:${folder.id}`
                        const isOpen = Boolean(openFolders[folderKey])
                        const folderItems = columnItems.filter((item) => item.folderId === folder.id)

                        return (
                          <div
                            key={folder.id}
                            className="rounded-[var(--radius-lg)] border border-[var(--border)] overflow-hidden transition-colors duration-200 hover:border-[var(--border-strong)]"
                            style={{ background: 'var(--bg-elevated)' }}
                          >
                            {/* Folder Menu Trigger */}
                            <button
                              type="button"
                              onClick={() => toggleFolder(column.key, folder.id)}
                              aria-expanded={isOpen}
                              className="w-full px-3.5 py-2.5 flex items-center justify-between gap-3 text-left cursor-pointer transition-colors"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                {isOpen ? (
                                  <FolderOpen size={15} className="text-[var(--accent)] shrink-0" />
                                ) : (
                                  <Folder size={15} className="text-[var(--text-secondary)] shrink-0" />
                                )}
                                <div className="min-w-0">
                                  <div className="font-display font-semibold text-xs sm:text-[13px] text-[var(--text-primary)] truncate">
                                    {folder.name}
                                  </div>
                                  <div className="text-[11px] text-[var(--text-tertiary)] truncate">
                                    {folder.description}
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center gap-2 shrink-0">
                                <span
                                  className="font-mono text-[10px] px-2 py-0.5 rounded-full border border-[var(--border)] text-[var(--text-tertiary)]"
                                  style={{ background: 'var(--bg-card)' }}
                                >
                                  {folderItems.length}
                                </span>
                                <ChevronDown
                                  size={14}
                                  className={`text-[var(--text-tertiary)] transition-transform duration-200 ${
                                    isOpen ? 'rotate-180 text-[var(--accent)]' : ''
                                  }`}
                                />
                              </div>
                            </button>

                            {/* Expanded Folder Contents */}
                            <AnimatePresence initial={false}>
                              {isOpen && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                                  className="overflow-hidden border-t border-[var(--border-subtle)]"
                                  style={{ background: 'var(--bg-card)' }}
                                >
                                  <div className="p-2.5 space-y-1.5">
                                    {folderItems.length > 0 ? (
                                      folderItems.map((item) => (
                                        <button
                                          key={item.id}
                                          type="button"
                                          onClick={() => {
                                            setActiveImageIdx(0)
                                            setActiveItem(item)
                                          }}
                                          className="w-full px-3 py-2 rounded-[var(--radius-md)] border border-[var(--border-subtle)] hover:border-[var(--accent-border)] flex items-center justify-between gap-3 text-left transition-colors cursor-pointer group/item"
                                          style={{ background: 'var(--bg-elevated)' }}
                                        >
                                          <div className="min-w-0">
                                            <div className="flex items-center gap-1.5 font-display font-semibold text-xs text-[var(--text-primary)] group-hover/item:text-[var(--accent)] transition-colors">
                                              <FileText size={12} className="text-[var(--accent)] shrink-0" />
                                              <span className="truncate">{item.title}</span>
                                            </div>
                                            <p className="text-[11px] text-[var(--text-tertiary)] truncate mt-0.5">
                                              {item.summary}
                                            </p>
                                          </div>
                                          <div className="flex items-center gap-2 shrink-0">
                                            {item.images && item.images.length > 0 && (
                                              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--text-tertiary)]">
                                                <ImageIcon size={11} className="text-[var(--accent)]" />
                                                <span>{item.images.length}</span>
                                              </span>
                                            )}
                                            <ArrowUpRight
                                              size={12}
                                              className="text-[var(--text-tertiary)] group-hover/item:text-[var(--accent)]"
                                            />
                                          </div>
                                        </button>
                                      ))
                                    ) : (
                                      <div
                                        className="px-3 py-2.5 rounded-[var(--radius-md)] border border-dashed border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                                        style={{ background: 'var(--bg-elevated)' }}
                                      >
                                        <div className="flex items-center gap-2 text-[11px] text-[var(--text-secondary)]">
                                          <FolderPlus size={13} className="text-[var(--accent)] shrink-0" />
                                          <span>Empty folder — ready for upcoming uploads</span>
                                        </div>
                                        <code className="font-mono text-[10px] text-[var(--text-tertiary)] truncate">
                                          {folder.uploadPath}
                                        </code>
                                      </div>
                                    )}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>

          {/* Section End Chapter Divider */}
          <div className="section-divider" />
        </div>
      </section>

      {/* ── Interactive Note / Lab Viewer Modal ── */}
      <AnimatePresence>
        {activeItem && (
          <div className="fixed inset-0 z-[95] flex items-center justify-center p-3 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setActiveItem(null)}
              className="absolute inset-0 backdrop-blur-sm"
              style={{ background: 'var(--overlay)' }}
            />

            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.985 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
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
                    // {activeFolderMeta?.trackTitle} / {activeFolderMeta?.folderName}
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
                {/* Concise Markdown Writeup */}
                <MarkdownViewer content={activeItem.content} />

                {/* Screenshot Gallery (when screenshots are attached) */}
                {activeItem.images && activeItem.images.length > 0 && (
                  <div className="space-y-2.5 pt-2 border-t border-[var(--border-subtle)]">
                    <div
                      className="rounded-xl border border-[var(--border)] overflow-hidden"
                      style={{ background: 'var(--bg-elevated)' }}
                    >
                      <img
                        src={activeItem.images[activeImageIdx]?.src || activeItem.images[0]?.src}
                        alt={
                          activeItem.images[activeImageIdx]?.caption ||
                          `${activeItem.title} screenshot`
                        }
                        className="w-full aspect-video object-contain"
                        loading="lazy"
                      />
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
                              className={`rounded-lg border overflow-hidden cursor-pointer transition-all ${
                                isSelected
                                  ? 'border-[var(--accent)] ring-1 ring-[var(--accent)]'
                                  : 'border-[var(--border)] opacity-75 hover:opacity-100'
                              }`}
                              style={{ background: 'var(--bg-elevated)' }}
                              aria-label={img.caption || `View screenshot ${idx + 1}`}
                            >
                              <img
                                src={img.src}
                                alt={img.caption || `Thumbnail ${idx + 1}`}
                                className="w-full aspect-video object-cover"
                                loading="lazy"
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
