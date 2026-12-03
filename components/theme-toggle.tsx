'use client';
import { useLanguage } from '@/components/LanguageProvider';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';

export function ThemeToggle() {
  const { locale } = useLanguage();
  const { resolvedTheme, setTheme } = useTheme();
  const dark = resolvedTheme === 'dark';
  return (
    <Button variant="ghost" size="icon"
      aria-label={locale === "vi" ? "Đổi giao diện sáng/tối" : "Switch light/dark theme"}
      onClick={() => setTheme(dark ? 'light' : 'dark')}>
      <Sun className="dark:hidden" />
      <Moon className="hidden dark:block" />
    </Button>
  );
}
