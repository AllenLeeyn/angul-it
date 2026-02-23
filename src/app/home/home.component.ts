import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { CardLayoutComponent } from '../shared/card-layout/card-layout.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CardLayoutComponent, MatButtonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

}
