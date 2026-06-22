import { enableProdMode } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';
import { environment } from './environments/environment';

// AOS (Animate On Scroll)
import AOS from 'aos';


if (environment.production) {
  enableProdMode();
}

platformBrowserDynamic().bootstrapModule(AppModule)
  .then(() => {
    try {
      // expose AOS on window so other modules can call refresh()
      (window as any).AOS = AOS;
      AOS.init({ once: true, duration: 800 });
    } catch (e) {
      console.warn('AOS failed to initialize', e);
    }
  })
  .catch(err => console.error(err));
