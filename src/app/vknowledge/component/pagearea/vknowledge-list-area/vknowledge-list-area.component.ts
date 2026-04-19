import { Component, Input } from '@angular/core';
import { VknowledgeItem } from '../../../service/api/vknowledge-api-service';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-vknowledge-list-area',
  imports: [CommonModule],
  templateUrl: './vknowledge-list-area.component.html',
  styleUrls: ['./vknowledge-list-area.component.scss'],
})
export class VknowledgeListAreaComponent {
  constructor() {}

  @Input() data: VknowledgeItem[] = [];
}
