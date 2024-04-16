import { Component } from '@angular/core';
import { ProfilButtonComponent } from 'src/app/components/profil-button/profil-button.component';

@Component({
  selector: 'app-profil',
  standalone: true,
  imports: [ProfilButtonComponent],
  templateUrl: './profil.component.html',
  styleUrl: './profil.component.css'
})
export class ProfilComponent {

}

