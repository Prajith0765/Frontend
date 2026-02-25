import { Component, EventEmitter, Input, Output} from '@angular/core';
import { CommonModule } from '@angular/common';
import { KENDO_GRID } from '@progress/kendo-angular-grid';
import { KENDO_INPUTS } from '@progress/kendo-angular-inputs';
import { GridColumnDTO } from '../../../Models/grid-column-dto';

@Component({
  selector: 'app-grid-table',
  standalone: true,
  imports: [CommonModule, KENDO_GRID, KENDO_INPUTS],
  templateUrl: './grid-table.html',
  styleUrl: './grid-table.scss',
})
export class GridTable {

  @Input() set data(value: any[]) {
  this.gridView = value || [];
  }

  @Input() columns: GridColumnDTO[] = [];

  @Output() edit = new EventEmitter<any>();
  @Output() delete = new EventEmitter<any>();
  @Output() create = new EventEmitter<void>();

  gridView: any[] = [];

  
}