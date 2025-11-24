import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PostCardComponent } from './components/post-card/post-card.component';
import { TruncatePipe } from './pipes/truncate.pipe';
import { AutoFocusDirective } from './directives/auto-focus.directive';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    PostCardComponent,
    TruncatePipe,
    AutoFocusDirective
  ],
  imports: [
    CommonModule,
    FormsModule
  ],
  exports: [
    PostCardComponent,
    TruncatePipe
  ]
})
export class SharedModule { }
