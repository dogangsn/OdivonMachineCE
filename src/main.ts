import { registerLocaleData } from '@angular/common';
import localeTr from '@angular/common/locales/tr';
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { capturePasswordCode } from './app/core/auth/password-links';

registerLocaleData(localeTr);

capturePasswordCode();

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
