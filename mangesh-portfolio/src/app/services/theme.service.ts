import { Injectable, signal, computed, effect, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type Theme = 'dark' | 'light';

@Injectable({ providedIn: 'root' })
export class ThemeService {
    private readonly platformId = inject(PLATFORM_ID);
    private readonly isBrowser = isPlatformBrowser(this.platformId);

    /** Current theme signal */
    readonly theme = signal<Theme>(this.getInitialTheme());

    /** Convenience computed */
    readonly isDark = computed(() => this.theme() === 'dark');

    constructor() {
        // Sync the class on <html> whenever the signal changes
        effect(() => {
            if (!this.isBrowser) return;
            const root = document.documentElement;
            if (this.theme() === 'light') {
                root.classList.add('light-theme');
            } else {
                root.classList.remove('light-theme');
            }
        });
    }

    toggleTheme(): void {
        const next: Theme = this.isDark() ? 'light' : 'dark';
        this.theme.set(next);
        if (this.isBrowser) {
            localStorage.setItem('theme', next);
        }
    }

    private getInitialTheme(): Theme {
        if (!this.isBrowser) return 'dark';
        const stored = localStorage.getItem('theme') as Theme | null;
        if (stored === 'light' || stored === 'dark') return stored;

        // Auto-detect based on current time of day (6 AM – 6 PM = light)
        const hour = new Date().getHours();
        return (hour >= 6 && hour < 18) ? 'light' : 'dark';
    }
}
