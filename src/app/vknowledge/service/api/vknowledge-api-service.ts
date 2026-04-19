import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface VknowledgeItem {
  id: number;
  name: string;
  status: 'NEW' | 'PROCESSING' | 'DONE';
  createdDate: Date;
}

@Injectable({
  providedIn: 'root'
})
export class VknowledgeApiService {

  constructor() {}

  getList(): Observable<VknowledgeItem[]> {
    const mockData: VknowledgeItem[] = [
      { id: 1, name: 'Angular Basics', status: 'DONE', createdDate: new Date('2024-01-10') },
      { id: 2, name: 'RxJS Deep Dive', status: 'PROCESSING', createdDate: new Date('2024-02-15') },
      { id: 3, name: 'Clean Architecture', status: 'NEW', createdDate: new Date('2024-03-20') },
      { id: 4, name: 'Angular Routing', status: 'DONE', createdDate: new Date('2024-04-05') },
      { id: 5, name: 'State Management', status: 'PROCESSING', createdDate: new Date('2024-04-12') },
      { id: 6, name: 'HTTP Client', status: 'DONE', createdDate: new Date('2024-04-18') },
      { id: 7, name: 'Forms Validation', status: 'NEW', createdDate: new Date('2024-05-01') },
      { id: 8, name: 'Component Communication', status: 'PROCESSING', createdDate: new Date('2024-05-10') },
      { id: 9, name: 'Lazy Loading Modules', status: 'DONE', createdDate: new Date('2024-05-20') },
      { id: 10, name: 'Performance Optimization', status: 'NEW', createdDate: new Date('2024-06-01') },
    ];

    return of(mockData);
  }
}