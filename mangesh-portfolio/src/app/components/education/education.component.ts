import { Component } from '@angular/core';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';

@Component({
    selector: 'app-education',
    standalone: true,
    imports: [ScrollAnimateDirective],
    templateUrl: './education.component.html',
    styleUrl: './education.component.scss',
})
export class EducationComponent { }
