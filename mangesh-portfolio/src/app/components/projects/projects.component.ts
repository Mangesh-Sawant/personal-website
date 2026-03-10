import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';

interface Project {
    title: string;
    description: string;
    tech: string[];
    liveUrl: string;
    color: string;
}

@Component({
    selector: 'app-projects',
    standalone: true,
    imports: [CommonModule, ScrollAnimateDirective],
    templateUrl: './projects.component.html',
    styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
    projects: Project[] = [
        {
            title: 'Talenlio',
            description:
                'Architected a scalable RESTful API using Node.js, Express, TypeScript, and MongoDB for the Talenlio Teach platform with real-time features via Socket.io. Implemented JWT-based authentication and role-based access control. Developed micro-backend services, including a QR code generator and PDF data extraction API using FastAPI and Python Jinja.',
            tech: ['Node.js', 'Express', 'TypeScript', 'MongoDB', 'Socket.io', 'FastAPI', 'Python'],
            liveUrl: 'https://www.talenlio.ai/',
            color: '#00d2ff',
        },
        {
            title: 'Pdfroom',
            description:
                'Built a full-stack SaaS platform featuring an Angular-based editor with live preview and JSON data binding. Integrated ChatGPT for automated template generation from images and n8n for pixel-perfect PDF output via Puppeteer.',
            tech: ['Angular', 'TypeScript', 'ChatGPT', 'n8n', 'Puppeteer', 'Node.js'],
            liveUrl: 'https://app.pdfroom.ai',
            color: '#7b2ff7',
        },
    ];
}
