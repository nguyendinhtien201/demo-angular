import { Component } from '@angular/core';
import { VknowledgeListComponent } from '../../pagearea/vknowledge-list/vknowledge-list.component';

@Component({
  standalone: true,
  selector: 'app-vknowledge-toppage',
  imports: [VknowledgeListComponent],
  templateUrl: './vknowledge-toppage.component.html',
  styleUrls: ['./vknowledge-toppage.component.scss'],
})
export class VknowledgeToppageComponent {}
