import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-universal-backbutton',
  standalone: true,
  imports: [],
  templateUrl: './universal-backbutton.component.html',
  styleUrl: './universal-backbutton.component.css'
})
export class UniversalBackbuttonComponent {

  constructor(private router: Router) { }

  goBack() {
    this.router.navigate(['/overview']);
  }

}
