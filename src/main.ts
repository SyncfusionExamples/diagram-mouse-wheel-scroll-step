import { bootstrapApplication } from '@angular/platform-browser';
import { provideZoneChangeDetection } from '@angular/core';
import { AppComponent } from './app/app.component';
// import { registerLicense } from '@syncfusion/ej2-base';

// TODO: license – add your Syncfusion license key to remove the trial banner.
// registerLicense('YOUR_LICENSE_KEY');

bootstrapApplication(AppComponent, {
    providers: [provideZoneChangeDetection({ eventCoalescing: true })]
}).catch((err: unknown) => console.error(err));
