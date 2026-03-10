import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';

interface SkillCategory {
    title: string;
    icon: string;
    skills: string[];
}

@Component({
    selector: 'app-skills',
    standalone: true,
    imports: [CommonModule, ScrollAnimateDirective],
    templateUrl: './skills.component.html',
    styleUrl: './skills.component.scss',
})
export class SkillsComponent {
    categories: SkillCategory[] = [
        {
            title: 'Frontend',
            icon: '🎨',
            skills: ['Angular', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
        },
        {
            title: 'Backend',
            icon: '⚙️',
            skills: ['Node.js', 'Express.js', 'MongoDB', 'FastAPI', 'Python'],
        },
        {
            title: 'Angular Expertise',
            icon: '🅰️',
            skills: [
                'Component Architecture',
                'Lazy Loading',
                'Reactive Forms',
                'RxJS',
                'Routing',
                'Change Detection',
                'Performance Optimization',
                'Reusable Library Components',
            ],
        },
        {
            title: 'Tools & DevOps',
            icon: '🛠️',
            skills: ['Git', 'GitHub', 'Postman', 'VS Code', 'WebStorm', 'Figma', 'ClickUp', 'n8n'],
        },
    ];
}
