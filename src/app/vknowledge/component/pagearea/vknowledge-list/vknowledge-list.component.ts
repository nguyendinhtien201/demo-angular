import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { VknowledgeApiService, VknowledgeItem } from '../../../service/api/vknowledge-api-service';
import { VknowledgeListAreaComponent } from '../vknowledge-list-area/vknowledge-list-area.component';
import { VknowledgeModalListComponent } from '../../parts/vknowledge-modal-list/vknowledge-modal-list.component'; // 🔥 thêm
import { MatDialog } from '@angular/material/dialog';

@Component({
  standalone: true,
  selector: 'app-vknowledge-list',
  imports: [VknowledgeListAreaComponent],
  templateUrl: './vknowledge-list.component.html',
  styleUrls: ['./vknowledge-list.component.scss'],
})
export class VknowledgeListComponent implements OnInit {
  selectedList: VknowledgeItem[] = [];

  constructor(
    private api: VknowledgeApiService,
    private dialog: MatDialog,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {}

  openModal(): void {
    this.api.getList().subscribe((res) => {
      const dataWithSelected = res.map((item) => ({
        ...item,
        selected: this.selectedList.some((x) => x.id === item.id),
      }));

      const dialogRef = this.dialog.open(VknowledgeModalListComponent, {
        data: dataWithSelected,
      });

      dialogRef.afterClosed().subscribe((result) => {
        if (result) {
          this.handleAdd(result);
          this.cdr.detectChanges();
        }
      });
    });
  }

  handleAdd(items: VknowledgeItem[]): void {
    this.selectedList = [...items];
  }
}
