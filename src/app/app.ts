import { Component, OnInit, signal } from '@angular/core';
import { initFlowbite } from 'flowbite';
import { Navbar } from './navbar/navbar';
import { Footer } from './footer/footer';
import { ContactUs } from './contact-us/contact-us';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [Navbar, Footer, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  protected readonly title = signal('trendifyApp');
  ngOnInit(): void {
    initFlowbite();
  }
}
