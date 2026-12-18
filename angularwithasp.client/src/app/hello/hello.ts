import { Component } from '@angular/core';

@Component({
  selector: 'app-hello',
  standalone: false,
  templateUrl: './hello.html',
  styleUrl: './hello.css',
})
export class Hello {
  message = 'Hello from AngularWithASP!';
}
