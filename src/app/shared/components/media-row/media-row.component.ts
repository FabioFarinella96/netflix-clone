import { Component, Input, OnInit, signal } from '@angular/core';

import { MediaCardComponent } from '../media-card/media-card.component';
import { CommonModule } from '@angular/common';
import { Carousel } from 'primeng/carousel';

@Component({
  selector: 'app-media-row',
  standalone: true,
  imports: [MediaCardComponent, CommonModule, Carousel],
  templateUrl: './media-row.component.html',
  styleUrls: ['./media-row.component.scss'],
})
export class MediaRowComponent implements OnInit {
  @Input() title: string = '';
  @Input() items: any[] = [];
  @Input() type: 'anime' | 'manga' = 'anime';

  responsiveOptions = signal<any[] | undefined>(undefined);

  ngOnInit(): void {
    this.responsiveOptions.set([
      {
        breakpoint: '1400px',
        numVisible: 2,
        numScroll: 1,
      },
      {
        breakpoint: '1199px',
        numVisible: 3,
        numScroll: 1,
      },
      {
        breakpoint: '767px',
        numVisible: 2,
        numScroll: 1,
      },
      {
        breakpoint: '575px',
        numVisible: 1,
        numScroll: 1,
      },
    ]);
  }
}
