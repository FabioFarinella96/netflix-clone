import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-media-card',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './media-card.component.html',
  styleUrls: ['./media-card.component.scss'],
})
export class MediaCardComponent {
  @Input() id!: number;
  @Input() title!: string;
  @Input() image!: string;
  @Input() score?: number;
  @Input() type: 'anime' | 'manga' = 'anime';
}
