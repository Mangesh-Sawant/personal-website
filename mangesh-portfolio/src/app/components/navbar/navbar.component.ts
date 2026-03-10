import { Component, HostListener, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../services/theme.service';

@Component({
    selector: 'app-navbar',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './navbar.component.html',
    styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
    private readonly themeService = inject(ThemeService);
    readonly isDark = this.themeService.isDark;

    scrolled = signal(false);
    mobileOpen = signal(false);
    activeSection = signal('hero');

    navLinks = [
        { label: 'Home', target: 'hero' },
        { label: 'About', target: 'about' },
        { label: 'Skills', target: 'skills' },
        { label: 'Experience', target: 'experience' },
        { label: 'Projects', target: 'projects' },
        { label: 'Education', target: 'education' },
        { label: 'Contact', target: 'contact' },
    ];

    @HostListener('window:scroll')
    onScroll(): void {
        this.scrolled.set(window.scrollY > 50);
        this.updateActiveSection();
    }

    toggleMobile(): void {
        this.mobileOpen.update((v) => !v);
    }

    toggleTheme(): void {
        this.themeService.toggleTheme();
    }

    scrollTo(sectionId: string): void {
        this.mobileOpen.set(false);
        const el = document.getElementById(sectionId);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    private updateActiveSection(): void {
        for (const link of [...this.navLinks].reverse()) {
            const el = document.getElementById(link.target);
            if (el) {
                const rect = el.getBoundingClientRect();
                if (rect.top <= 150) {
                    this.activeSection.set(link.target);
                    break;
                }
            }
        }
    }
}
