import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { PostService } from '../../../../core/services/post.service';

@Component({
  selector: 'app-compose',
  templateUrl: './compose.component.html',
  styleUrls: ['./compose.component.css']
})
export class ComposeComponent {

  @Output() posted = new EventEmitter<void>();   // notify parent

  // Form with validation
  postForm = this.fb.group({
    topic: ['', Validators.required],
    content: ['', [Validators.required, Validators.minLength(5)]],
    author: ['']   // optional → anonymous by default
  });

  constructor(private fb: FormBuilder, private postService: PostService) {}

  submitPost() {
    if (this.postForm.invalid) return;

    const value = this.postForm.value;

    this.postService.addPost({
      topic: value.topic!,
      content: value.content!,
      author: value.author || 'Anonymous',
      likes: 0,
      createdAt: new Date().toISOString(),
      replies: []
    }).subscribe(() => {
      this.postForm.reset(); // Clear form
      this.posted.emit();    // Notify parent to refresh feed
    });
  }
}
