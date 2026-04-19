import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { VknowledgeToppageComponent } from './component/page/vknowledge-toppage/vknowledge-toppage.component';

const routes: Routes = [
  {
    path: '',
    component: VknowledgeToppageComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class VknowledgeRoutingModule {}