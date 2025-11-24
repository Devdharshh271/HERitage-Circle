import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Post } from '../models/post.model';
import { switchMap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class PostService {

  private baseUrl = 'api/posts';

  constructor(private http: HttpClient) {}

  getPosts(): Observable<Post[]> {
    return this.http.get<Post[]>(this.baseUrl);
  }

  getPostsByTopic(topic: string): Observable<Post[]> {
    return this.http.get<Post[]>(`${this.baseUrl}/?topic=${topic}`);
  }

  addPost(post: Partial<Post>): Observable<Post> {
    return this.http.post<Post>(this.baseUrl, post);
  }

  likePost(post: Post): Observable<Post> {
    const updated = { ...post, likes: post.likes + 1 };
    return this.http.put<Post>(`${this.baseUrl}/${post.id}`, updated);
  }

  addReply(id: number, replyText: string): Observable<Post> {
  return this.http.get<Post>(`${this.baseUrl}/${id}`).pipe(
    switchMap(post => {
      const updatedReplies = [...post.replies, replyText];
      const updated = { ...post, replies: updatedReplies };
      return this.http.put<Post>(`${this.baseUrl}/${id}`, updated);
    })
  );
}

}
