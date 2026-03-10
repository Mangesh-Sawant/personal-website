import { Component } from '@angular/core';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';

@Component({
    selector: 'app-about',
    standalone: true,
    imports: [ScrollAnimateDirective],
    templateUrl: './about.component.html',
    styleUrl: './about.component.scss',
})
export class AboutComponent { }
