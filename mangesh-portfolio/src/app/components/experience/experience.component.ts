import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';

interface Experience {
    title: string;
    company: string;
    location: string;
    period: string;
    highlights: string[];
}

@Component({
    selector: 'app-experience',
    standalone: true,
    imports: [CommonModule, ScrollAnimateDirective],
    templateUrl: './experience.component.html',
    styleUrl: './experience.component.scss',
})
export class ExperienceComponent {
    experiences: Experience[] = [
        {
            title: 'Angular Developer',
            company: 'ILMTEC Solutions',
            location: 'Pune',
            period: 'May 2023 – Jan 2026',
            highlights: [
                'Engineered modular Angular apps using Lazy Loading and AOT compilation, achieving a 35% reduction in initial bundle size.',
                'Developed a centralized Shared UI Library, decreasing feature development time by 20% and ensuring design consistency across 4+ modules.',
                'Architected data-intensive dashboards integrating RESTful APIs with RxJS for efficient state management.',
                'Translated Figma wireframes into responsive, accessible UI components using Tailwind CSS.',
                'Mentored junior developers and facilitated sprint planning and code reviews in an Agile environment.',
            ],
        },
        {
            title: 'Frontend Engineer Intern',
            company: 'ILMTEC Solutions',
            location: 'Pune',
            period: 'Feb 2023 – May 2023',
            highlights: [
                'Developed foundational skills in clean, reusable Angular code.',
                'Independently delivered minor features and resolved bugs, improving application stability.',
            ],
        },
    ];
}
