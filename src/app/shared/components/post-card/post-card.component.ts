import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Post } from '../../../core/models/post.model';
import { PostService } from '../../../core/services/post.service';


@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.css']
})
export class PostCardComponent {

  @Input() post!: Post;   
  @Output() liked = new EventEmitter<Post>(); 

  onLike() {
    this.liked.emit(this.post);
  }

  replyText: string = "";

  sendReply() {
  if (!this.replyText.trim()) return;

  this.postService.addReply(this.post.id, this.replyText).subscribe(updatedPost => {
    this.post.replies = updatedPost.replies;
  });

  this.replyText = "";
}

constructor(private postService: PostService) {}

}
