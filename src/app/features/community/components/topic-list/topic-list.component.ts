import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-topic-list',
  templateUrl: './topic-list.component.html',
  styleUrls: ['./topic-list.component.css']
})
export class TopicListComponent {

  topics = ['Mental Health', 'Career', 'Motherhood', 'Relationships', 'Self-Care'];

  constructor(private router: Router) {}

  selectTopic(topic: string) {
    this.router.navigate(['/community/topic', topic]);
  }

}
