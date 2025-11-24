export interface Reply {
  id: number;
  postId: number;
  content: string;
  author?: string;
  createdAt: string;
}

export interface Post {
  id: number;
  topic: string;
  content: string;
  author?: string; 
  createdAt: string;    
  likes: number;
  replies: Reply[];
}
