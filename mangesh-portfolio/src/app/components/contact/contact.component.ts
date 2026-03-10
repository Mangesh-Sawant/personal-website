import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';

@Component({
    selector: 'app-contact',
    standalone: true,
    imports: [CommonModule, FormsModule, ScrollAnimateDirective],
    templateUrl: './contact.component.html',
    styleUrl: './contact.component.scss',
})
export class ContactComponent {
    formData = {
        name: '',
        email: '',
        message: '',
    };

    socials = [
        {
            label: 'Email',
            icon: 'email',
            value: 'mangeshsawant0704@gmail.com',
            href: 'mailto:mangeshsawant0704@gmail.com',
        },
        {
            label: 'Phone',
            icon: 'phone',
            value: '+91 7709626277',
            href: 'tel:+917709626277',
        },
        {
            label: 'LinkedIn',
            icon: 'linkedin',
            value: 'mangesh-sawant',
            href: 'https://www.linkedin.com/in/mangesh-sawant-47554024a/',
        },
        {
            label: 'GitHub',
            icon: 'github',
            value: 'Mangesh-Sawant',
            href: 'https://github.com/Mangesh-Sawant',
        },
    ];

    submitForm(): void {
        const subject = encodeURIComponent(`Portfolio Contact from ${this.formData.name}`);
        const body = encodeURIComponent(
            `Name: ${this.formData.name}\nEmail: ${this.formData.email}\n\nMessage:\n${this.formData.message}`
        );
        window.open(`mailto:mangeshsawant0704@gmail.com?subject=${subject}&body=${body}`, '_self');
    }
}
