'use client';

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowUpRight, Code2, FileText, FolderCode, Search } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useLanguage } from '@/components/LanguageProvider';
import { buildSearchItems, searchItems, type SearchItem } from '@/lib/site-search';
import styles from './QuickSearch.module.css';

const icons = { page: FileText, skill: Code2, project: FolderCode };

export default function QuickSearch({ onNavigate }: { onNavigate?: () => void }) {
  const { locale, t } = useLanguage();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const en = locale === 'en';
  const label = en ? 'Quick search' : 'Tìm kiếm nhanh';
  const items = useMemo(() => buildSearchItems(t), [t]);
  const results = useMemo(() => searchItems(items, query), [items, query]);
  const selected = Math.min(active, Math.max(0, results.length - 1));

  function changeOpen(value: boolean) {
    setOpen(value);
    if (value) { setQuery(''); setActive(0); }
  }

  useEffect(() => {
    function handleShortcut(event: globalThis.KeyboardEvent) {
      if (event.isComposing || event.repeat || event.altKey || event.shiftKey) return;
      if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== 'k') return;
      // Do not stack search on top of a certificate or another modal.
      if (!open && document.querySelector('[role="dialog"][data-state="open"]')) return;
      event.preventDefault();
      if (open) { inputRef.current?.focus(); return; }
      setQuery('');
      setActive(0);
      setOpen(true);
    }
    window.addEventListener('keydown', handleShortcut, true);
    return () => window.removeEventListener('keydown', handleShortcut, true);
  }, [open]);

  useEffect(() => {
    if (open) listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [open, selected, query]);

  function navigate(item: SearchItem) {
    setOpen(false);
    onNavigate?.();
    router.push(item.href);
  }

  function handleKeys(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing || !results.length) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      setActive((selected + direction + results.length) % results.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      navigate(results[selected]);
    }
  }

  const kinds = en ? { page: 'Page', skill: 'Skill', project: 'Project' } : { page: 'Trang', skill: 'Kỹ năng', project: 'Dự án' };

  return (
    <Dialog open={open} onOpenChange={changeOpen}>
      <DialogTrigger asChild>
        <button type="button" className={styles.trigger} aria-label={label} title={`${label} (Ctrl / Cmd + K)`} aria-keyshortcuts="Control+K Meta+K">
          <Search size={19} strokeWidth={1.8} aria-hidden="true" />
          <kbd className={styles.shortcut}>Ctrl K</kbd>
        </button>
      </DialogTrigger>
      <DialogContent className={styles.dialog} onOpenAutoFocus={(event) => { event.preventDefault(); inputRef.current?.focus(); }}>
        <DialogTitle className={styles.title}>{label}</DialogTitle>
        <DialogDescription className={styles.description}>
          {en ? 'Find pages, technologies and projects across the portfolio.' : 'Tìm trang, công nghệ và dự án trên toàn bộ portfolio.'}
        </DialogDescription>
        <div className={styles.inputBox}>
          <Search size={20} aria-hidden="true" />
          <input ref={inputRef} type="text" role="combobox" aria-label={label} aria-expanded={true} aria-autocomplete="list" aria-controls={listId}
            aria-activedescendant={results.length ? `${listId}-${selected}` : undefined}
            autoComplete="off" spellCheck={false} value={query} placeholder={en ? 'Try Python, Finance Planner...' : 'Ví dụ: Python, Finance Planner...'}
            onChange={(event) => { setQuery(event.target.value); setActive(0); }} onKeyDown={handleKeys} />
        </div>
        <div className={styles.resultsLabel}>{query.trim() ? (en ? 'Search results' : 'Kết quả tìm kiếm') : (en ? 'Quick navigation' : 'Điều hướng nhanh')}</div>
        <div ref={listRef} id={listId} role="listbox" aria-label={en ? 'Search results' : 'Kết quả tìm kiếm'} className={styles.results}>
          {results.map((item, index) => {
            const Icon = icons[item.kind];
            return (
              <button id={`${listId}-${index}`} key={item.id} type="button" role="option" aria-selected={selected === index} tabIndex={-1}
                className={styles.result} onClick={() => navigate(item)} onMouseDown={(event) => event.preventDefault()}>
                <span className={styles.icon}><Icon size={20} strokeWidth={1.8} aria-hidden="true" /></span>
                <span className={styles.copy}><strong>{item.title}</strong>{item.description && <small>{item.description}</small>}</span>
                <span className={styles.kind}>{kinds[item.kind]}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            );
          })}
        </div>
        {!results.length && <p role="status" className={styles.empty}>{en ? 'No results. Try another keyword.' : 'Không tìm thấy kết quả. Thử từ khóa khác.'}</p>}
        <div className={styles.footer}>
          <span><kbd>↑</kbd> <kbd>↓</kbd> {en ? 'Navigate' : 'Di chuyển'}</span>
          <span><kbd>Enter</kbd> {en ? 'Open' : 'Mở'}</span>
          <span><kbd>Esc</kbd> {en ? 'Close' : 'Đóng'}</span>
        </div>
      </DialogContent>
    </Dialog>
  );
}
