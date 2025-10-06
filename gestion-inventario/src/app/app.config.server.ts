import { ApplicationConfig } from '@angular/core';
import { provideServerRendering } from '@angular/platform-server';
import { importProvidersFrom } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { provideRouter } from '@angular/router';

export const config: ApplicationConfig = {
  providers: [
    provideServerRendering(),
    provideRouter([]),
    importProvidersFrom(FormsModule),
  ],
};
