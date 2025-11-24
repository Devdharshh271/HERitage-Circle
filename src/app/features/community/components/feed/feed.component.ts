import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PostService } from '../../../../core/services/post.service';
import { Post } from '../../../../core/models/post.model';

@Component({
  selector: 'app-feed',
  templateUrl: './feed.component.html',
  styleUrls: ['./feed.component.css']
})
export class FeedComponent implements OnInit {

  posts: Post[] = [];
  topicName: string | null = null;

  constructor(
    private postService: PostService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {


    this.route.paramMap.subscribe(params => {
      this.topicName = params.get('topicName');

      if (this.topicName) {
        this.postService.getPostsByTopic(this.topicName).subscribe(data => {
          this.posts = data;
        });
      } else {
        this.refreshFeed();
      }

      const quotes = [
        "You are stronger than you think.",
        "Your story matters, ALWAYS.",
        "Healing begins when you share.",
        "You deserve kindness, especially from yourself.",
        "Small steps also count as progress.",
        "Your feelings are valid.",
        "You are enough, exactly as you are.",
        "Bravery is simply carrying on despite fear."
  ];
  this.dailyQuote = quotes[Math.floor(Math.random() * quotes.length)];

    });

  }

  refreshFeed() {
    this.postService.getPosts().subscribe(data => {
      this.posts = data;
    });
  }

  onLike(post: Post) {
    this.postService.likePost(post).subscribe(updated => {
      post.likes = updated.likes;
    });
  }

  dailyQuote: string = "";

}
