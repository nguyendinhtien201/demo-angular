import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-vknowledge-modal-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './vknowledge-modal-list.component.html',
  styleUrls: ['./vknowledge-modal-list.component.scss'],
})
export class VknowledgeModalListComponent {
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any[],
    private dialogRef: MatDialogRef<VknowledgeModalListComponent>,
  ) {
    console.log('DATA IN MODAL:', data);
  }

  onSave() {
    const selectedItems = this.data.filter((x) => x.selected);
    console.log('selectedItems:', selectedItems);
    this.dialogRef.close(selectedItems);
  }

  onClose() {
    this.dialogRef.close();
  }

  onSelect(item: any) {
    item.selected = !item.selected;
  }

  onRowClick(item: any) {
    item.selected = !item.selected;
  }

  onSelectAll(event: any) {
    const checked = event.target.checked;
    this.data.forEach((item: any) => {
      item.selected = checked;
    });
  }
}
