import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';
import { ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';

import { CommunityRoutingModule } from './community-routing.module';
import { FeedComponent } from './components/feed/feed.component';
import { ComposeComponent } from './components/compose/compose.component';
import { TopicListComponent } from './components/topic-list/topic-list.component';
import { MoodCheckComponent } from './components/mood-check/mood-check.component';


@NgModule({
  declarations: [
    FeedComponent,
    ComposeComponent,
    TopicListComponent,
    MoodCheckComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    CommunityRoutingModule,
    SharedModule,
    FormsModule
  ]
})
export class CommunityModule { }
