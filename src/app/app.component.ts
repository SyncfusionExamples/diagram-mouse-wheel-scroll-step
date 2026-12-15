import { Component } from '@angular/core';
import { MouseWheelScrollStepComponent } from './mouse-wheel-scroll-step/mouse-wheel-scroll-step.component';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [MouseWheelScrollStepComponent],
    template: `
        <main class="sample-page">
            <h1 class="sample-title">Mouse Wheel Scroll Step</h1>
            <control-content></control-content>
        </main>
    `
})
export class AppComponent { }
