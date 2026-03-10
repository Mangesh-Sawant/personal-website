import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';
import { AnimationOptions, LottieComponent } from 'ngx-lottie';
import { Email } from '../../services/email/email';

@Component({
    selector: 'app-contact',
    standalone: true,
    imports: [CommonModule, FormsModule, ScrollAnimateDirective, LottieComponent],
    templateUrl: './contact.component.html',
    styleUrl: './contact.component.scss',
})
export class ContactComponent {
    formData = {
        from_name: '',
        reply_to: '',
        message: '',
    };

    isSubmitting = false;
    submitStatus: 'success' | 'error' | null = null;
    showLottie = false;

    options: AnimationOptions = {
        path: '/assets/email-sent-animation.json',
        loop: false,
        autoplay: true
    };

    constructor(private emailService: Email, private cdr: ChangeDetectorRef) { }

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

    submitForm(e: Event): void {
        e.preventDefault();
        this.isSubmitting = true;

        const target = e.target as HTMLFormElement;

        this.emailService.sendEmail(target)
            .then((result) => {
                console.log(result.text);
                this.submitStatus = 'success';
                this.showLottie = true;

                // reset form
                this.formData = { from_name: '', reply_to: '', message: '' };
                this.cdr.detectChanges();

                setTimeout(() => {
                    this.showLottie = false;
                    this.cdr.detectChanges();
                }, 3000);
            }, (error) => {
                console.log(error.text);
                this.submitStatus = 'error';
                this.cdr.detectChanges();

                setTimeout(() => {
                    this.submitStatus = null;
                    this.cdr.detectChanges();
                }, 5000);
            })
            .finally(() => {
                this.isSubmitting = false;
                this.cdr.detectChanges();
            });
    }

    onAnimationComplete(): void {
        this.showLottie = false;
        this.cdr.detectChanges();
    }
}
