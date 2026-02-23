import { Component, Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-card-layout',
  standalone: true,
  imports: [MatCardModule],
  templateUrl: './card-layout.component.html',
  styleUrl: './card-layout.component.scss',
})
export class CardLayoutComponent {
  /** Title shown in the top fixed-height row */
  @Input() title = '';
}
