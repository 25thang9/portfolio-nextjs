'use client';

import { ChevronDown, Download, Eye } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const versions = [
  { code: 'vi', label: 'Tiếng Việt', file: '/cv/Vu_Thi_Thanh_Thao_CV_VI.pdf' },
  { code: 'en', label: 'English', file: '/cv/Vu_Thi_Thanh_Thao_CV_EN.pdf' },
] as const;

export default function CvMenu() {
  const { locale } = useLanguage();
  const vi = locale === 'vi';

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button type="button" className="portfolio-button secondary cursor-pointer">
          <Download size={17} aria-hidden="true" />
          {vi ? 'Tải CV' : 'Download CV'}
          <ChevronDown size={15} aria-hidden="true" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" sideOffset={8} className="z-[100] w-64 rounded-xl border-border bg-popover p-2 text-popover-foreground shadow-lg">
        {versions.map((version, index) => (
          <div key={version.code}>
            {index > 0 && <DropdownMenuSeparator />}
            <DropdownMenuLabel>{version.label} · PDF</DropdownMenuLabel>
            <DropdownMenuItem asChild>
              <a href={version.file} target="_blank" rel="noopener noreferrer" className="cursor-pointer gap-2">
                <Eye size={16} aria-hidden="true" />
                {vi ? 'Xem trước' : 'Preview'}
              </a>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <a href={version.file} download className="cursor-pointer gap-2">
                <Download size={16} aria-hidden="true" />
                {vi ? 'Tải PDF' : 'Download PDF'}
              </a>
            </DropdownMenuItem>
          </div>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
