import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home {
  slides = [
    { title: 'Welcome to Arnav App', 
      description: 'Your one-stop solution for modern Angular apps.', 
      image: 'assets/slide1.jpg' },
    { title: 'Build Stunning Apps', 
      description: 'Multi-page, themeable, and responsive applications.', 
      image: 'assets/slide2.jpg' },
    { title: 'Easy to Use', 
      description: 'Simple structure for quick development and deployment.', 
      image: 'assets/slide3.jpg' },
  ];

  currentSlide = 0;

  constructor() {
    this.autoSlide();
  }

  autoSlide() {
    setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
  }

  prevSlide() {
    this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
  }
}
