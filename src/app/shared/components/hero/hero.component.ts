import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss'],
})
export class HeroComponent {
  @Input() title: string | undefined = '';
  @Input() synopsis: string | undefined = '';
  @Input() backgroundImage: string | undefined = '';
  @Input() animeId: number | undefined = 0;
}
