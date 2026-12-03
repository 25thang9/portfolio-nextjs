'use client';

import { useLanguage } from '@/components/LanguageProvider';
import { useState } from 'react';
import Image from 'next/image';
import { Trophy, GraduationCap, Medal, Globe, Images, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, ExternalLink } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { achievementGroups, type Achievement } from '@/lib/achievements';
import styles from './Achievements.module.css';

const icons = { scholarships: GraduationCap, honors: Trophy, conference: Globe };
const count = (items: Achievement[]) => items.reduce((sum, item) => sum + item.evidence.length, 0);
const scholarships = count(achievementGroups[0].items);
const fiveGood = count(achievementGroups[1].items.slice(0, 2));
const total = achievementGroups.reduce((sum, group) => sum + count(group.items), 0);
const stats = [
  { value: total, label: 'Lượt thành tích', icon: Trophy },
  { value: scholarships, label: 'Suất học bổng', icon: GraduationCap },
  { value: fiveGood, label: 'Danh hiệu SV5T cấp Khoa và Trường', icon: Medal },
];

export default function Achievements() {
  const { t } = useLanguage();
  const [selected, setSelected] = useState<Achievement | null>(null);
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const evidence = selected?.evidence[index];
  const length = selected?.evidence.length ?? 0;

  function show(item: Achievement) {
    setSelected(item);
    setIndex(0);
    setZoom(1);
    setOpen(true);
  }

  function selectEvidence(next: number) {
    if (next < 0 || next >= length) return;
    setIndex(next);
    setZoom(1);
  }

  return (
    <section className={styles.section} aria-labelledby="achievement-heading">
      <header className={styles.heading}>
        <span>✦ ACHIEVEMENTS &amp; HONORS</span>
        <h2 id="achievement-heading">{t("Dấu ấn sinh viên")}</h2>
      </header>
      <div className={styles.stats}>
        {stats.map(({ value, label, icon: Icon }) => (
          <article key={label} className={styles.stat}>
            <Icon size={25} aria-hidden="true" />
            <strong>{value}</strong>
            <span>{t(label)}</span>
          </article>
        ))}
      </div>
      <div className={styles.groups}>
        {achievementGroups.map((group) => {
          const Icon = icons[group.id];
          return (
            <section className={styles.group} key={group.id} aria-labelledby={`group-${group.id}`}>
              <h3 id={`group-${group.id}`}><Icon size={23} aria-hidden="true" />{t(group.title)}</h3>
              <div>
                {group.items.map((item) => (
                  <button key={item.title} type="button" className={styles.item} onClick={() => show(item)} aria-label={`${t("Xem minh chứng:")} ${t(item.title)}`} aria-haspopup="dialog">
                    <span className={styles.itemCopy}>
                      <strong>{t(item.title)}</strong>
                      <span>{t(item.summary)}</span>
                    </span>
                    <Images size={21} aria-hidden="true" className={styles.itemIcon} />
                  </button>
                ))}
              </div>
            </section>
          );
        })}
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className={styles.dialog} onKeyDown={(event) => {
          if (event.altKey || event.ctrlKey || event.metaKey) return;
          if (event.key === 'ArrowLeft') { event.preventDefault(); selectEvidence(index - 1); }
          if (event.key === 'ArrowRight') { event.preventDefault(); selectEvidence(index + 1); }
        }}>
          {selected && evidence && (
            <>
              <DialogTitle className={styles.dialogTitle}>{t(selected.title)}</DialogTitle>
              <DialogDescription className={styles.dialogDescription}>{t("Minh chứng theo năm ·")+" "}{t(selected.summary)}</DialogDescription>
              <div className={styles.years} aria-label={t("Chọn năm")}>
                {selected.evidence.map((item, i) => (
                  <button key={item.year} type="button" aria-pressed={i === index} className={styles.year} onClick={() => selectEvidence(i)}>{t(item.year)}</button>
                ))}
              </div>
              <div className={styles.viewer} tabIndex={0} aria-label={t("Ảnh minh chứng có thể cuộn khi phóng to")}>
                <Image key={evidence.src} src={evidence.src} alt={`${t(selected.title)} – ${t(evidence.year)}`} width={evidence.width} height={evidence.height} sizes="(max-width: 640px) 92vw, 850px" style={{ width: `${zoom * 100}%`, maxWidth: 'none', height: 'auto' }} />
              </div>
              <div className={styles.controls}>
                <button type="button" aria-label={t("Minh chứng trước")} disabled={index === 0} onClick={() => selectEvidence(index - 1)}><ChevronLeft size={20} /></button>
                <span aria-live="polite">{index + 1} / {length}</span>
                <button type="button" aria-label={t("Minh chứng tiếp theo")} disabled={index === length - 1} onClick={() => selectEvidence(index + 1)}><ChevronRight size={20} /></button>
                <div className={styles.zoom}>
                  <button type="button" aria-label={t("Thu nhỏ")} disabled={zoom <= 1} onClick={() => setZoom((z) => Math.max(1, z - .5))}><ZoomOut size={20} /></button>
                  <span>{Math.round(zoom * 100)}%</span>
                  <button type="button" aria-label={t("Phóng to")} disabled={zoom >= 3} onClick={() => setZoom((z) => Math.min(3, z + .5))}><ZoomIn size={20} /></button>
                  <a href={evidence.src} target="_blank" rel="noopener noreferrer" aria-label={t("Mở ảnh kích thước đầy đủ")}><ExternalLink size={18} /></a>
                </div>
              </div>
              <p className={styles.note}>{evidence.kind === 'email' ? t("Trích nội dung email thông báo hoặc xác nhận; không phải giấy khen chính thức. Thông tin riêng tư đã được lược bỏ.") : t("Ảnh giấy khen hoặc chứng nhận; thông tin cá nhân không cần thiết được che nếu có.")}</p>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
