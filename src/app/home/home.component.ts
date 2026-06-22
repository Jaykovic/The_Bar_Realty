import { HttpClient } from '@angular/common/http';
import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';

declare var bootstrap: any;

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
 projects = [
  {
    title: '2x3 Bedroom with BQ',
    location: 'Lugbe, Abuja',
    image: 'assets/images/1.png',
    status: 'available'
  },
  {
    title: 'Goldmine Parks & Garden',
    location: 'Lugbe, Abuja',
    image: 'assets/images/2.png',
    status: 'available'
  },
  {
    title: 'City View',
    location: 'Kubwa, Abuja',
    image: 'assets/images/3.jpeg',
    status: 'sold'
  },
  {
    title: '3 Bedroom Duplex with BQ',
    location: 'IKOM',
    image: 'assets/images/project-img.jpg',
    status: 'available'
  },
  {
    title: '3 Bedroom Duplex with BQ',
    location: 'IKOM',
    image: 'assets/images/project-img.jpg',
    status: 'available'
  },
  {
    title: '3 Bedroom Duplex with BQ',
    location: 'IKOM',
    image: 'assets/images/project-img.jpg',
    status: 'available'
  },
  {
    title: '3 Bedroom Duplex with BQ',
    location: 'IKOM',
    image: 'assets/images/project-img.jpg',
    status: 'available'
  },
  {
    title: '3 Bedroom Duplex with BQ',
    location: 'IKOM',
    image: 'assets/images/project-img.jpg',
    status: 'available'
  }
];
isSubmitting: boolean = false;
email: string = '';
private formspreeUrl = 'https://formspree.io/f/xjgekqrg';
 successMessage: string = 'Subscription successful';
 errorMessage: string = 'Something went wrong';

 @ViewChild('homeSuccessToast') homeSuccessToast!: ElementRef;
 @ViewChild('homeErrorToast') homeErrorToast!: ElementRef;

  constructor(private http: HttpClient) {}
  
    ngOnInit() {
    }

     subscribe() {
      if (!this.email) {
        this.errorMessage = 'Please enter your email address';
        try { const toast = new bootstrap.Toast(this.homeErrorToast.nativeElement); toast.show(); } catch (e) { alert(this.errorMessage); }
        return;
      }

      if (!this.validateEmail(this.email)) {
        this.errorMessage = 'Please enter a valid email address';
        return;
      }

    this.isSubmitting = true;

    const payload = {
      email: this.email,
      _subject: 'New Property Newsletter Signup'
    };

    this.http.post(this.formspreeUrl, payload, { headers: { Accept: 'application/json' } }).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.email = '';
        try {
          const toast = new bootstrap.Toast(this.homeSuccessToast.nativeElement);
          toast.show();
        } catch (e) {
          // fallback to alert
          //alert(this.successMessage);
          console.log(e)
        }
      },
      error: () => {
        this.isSubmitting = false;
        try {
          const toast = new bootstrap.Toast(this.homeErrorToast.nativeElement);
          toast.show();
        } catch (e) {
          console.log(e)
        }
      }
    });
  }

  validateEmail(email: string): boolean {
    // Simple RFC5322-ish regex for basic validation
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(email);
  }

  get emailInvalid(): boolean {
    return !!this.email && !this.validateEmail(this.email);
  }
}
