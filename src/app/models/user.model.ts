export interface User {
    user_id: string;
    username: string;
    avatar: string;
    status: string;
    friends: string[];
  }
  
  export interface Users {
    users: User[];
  }