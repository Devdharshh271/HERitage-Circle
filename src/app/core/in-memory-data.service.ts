import { InMemoryDbService } from 'angular-in-memory-web-api';
import { Injectable } from '@angular/core';
import { Post } from './models/post.model';

@Injectable({
  providedIn: 'root'
})
export class InMemoryDataService implements InMemoryDbService {
  createDb() {

    const posts: Post[] = [
      {
        id: 1,
        topic: 'Mental Health',
        content: 'Today I felt overwhelmed managing everything alone.',
        author: 'Anonymous',
        createdAt: new Date().toISOString(),
        likes: 3,
        replies: []
      },
      {
        id: 2,
        topic: 'Mental Health',
        content: 'I don’t know if anyone else feels this, but lately I wake up already tired. Even if I sleep for 8 hours, my mind feels heavy. I’m scared to tell my family because they think I’m the ‘strong one’.I don’t want to burden anyone… but I think I might be burnt out.How do you guys deal with this?',
        author: 'Anonymous',
        createdAt: new Date().toISOString(),
        likes: 3,
        replies: []
      },
      {
        id: 3,
        topic: 'Career',
        content: 'I’ve been working in the same company for 2 years and I finally got a chance at a promotion…but I’m doubting if I’m good enough. My male colleagues talk so confidently, and I freeze even when I know the answer.Does anyone else feel intimidated at work? How do you build confidence?',
        author: 'Anonymous',
        createdAt: new Date().toISOString(),
        likes: 7,
        replies: []
      },
      {
        id: 4,
        topic: 'Self-Care',
        content: 'Tried a 5-minute breathing exercise and it helped so much 💗',
        author: 'Anonymous',
        createdAt: new Date().toISOString(),
        likes: 8,
        replies: []
      },
      {
        id: 5,
        topic: 'Motherhood',
        content: 'I recently became a mom and honestly… I’m overwhelmed.Everyone around me makes it look easy, like they’re enjoying every second.But I’m exhausted, emotional, and sometimes I cry for no reason.Is this normal? How do other moms manage?',
        author: 'Anonymous',
        createdAt: new Date().toISOString(),
        likes: 18,
        replies: []
      },
      {
        id: 6,
        topic: 'Relationships',
        content: 'I’ve been in a relationship for 3 years and lately we keep arguing over the smallest things. I know we love each other, but I feel unheard sometimes.I don’t know if I’m overthinking or if something is really wrong. How do you talk about feelings without it turning into a fight?',
        author: 'Anonymous',
        createdAt: new Date().toISOString(),
        likes: 12,
        replies: []
      },
      {
        id: 7,
        topic: 'Relationships',
        content: 'I’ve been thinking a lot about how much emotional space I give in my relationships. I’ve always been the one people come to, but I rarely talk about my own feelings. I’m trying to break that habit now and speak up more. It feels unfamiliar, but freeing',
        author: 'Anonymous',
        createdAt: new Date().toISOString(),
        likes: 12,
        replies: []
      },
      {
        id: 8,
        topic: 'Mental Health',
        content: 'I’ve been feeling mentally exhausted these days. Even on days when nothing really goes wrong, I feel this heaviness inside me. I’m learning to slow down, take small pauses, and be gentler with myself instead of pretending I’m always okay. It’s a slow process, but I’m trying.',
        author: 'Anonymous',
        createdAt: new Date().toISOString(),
        likes: 45,
        replies: []
      }
    ];

    const topics = ['Mental Health', 'Career', 'Motherhood', 'Relationships', 'Self-Care'];

    return { posts, topics };
  }
}
