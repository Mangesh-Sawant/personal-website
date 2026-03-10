import { Component, inject } from '@angular/core';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';
import { ThemeService } from '../../services/theme.service';

@Component({
    selector: 'app-hero',
    standalone: true,
    imports: [ScrollAnimateDirective],
    templateUrl: './hero.component.html',
    styleUrl: './hero.component.scss',
})
export class HeroComponent {
    readonly isDark = inject(ThemeService).isDark;
    scrollToContact(): void {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }

    scrollToProjects(): void {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    }
}
