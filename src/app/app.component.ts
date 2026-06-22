import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
declare var AOS: any;

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  constructor(private router: Router) {}

  ngOnInit() {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      window.scrollTo(0, 0);
      try {
        // Refresh AOS to animate elements on route change
        if ((window as any).AOS && typeof (window as any).AOS.refresh === 'function') {
          (window as any).AOS.refresh();
        }
      } catch (e) {
        // ignore if AOS is not available
      }
    });
  }
}
