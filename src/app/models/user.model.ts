/* export interface User {
    userId: string;
    userName: string;
    avatar: string;
    status: string;
    favorites: string[];
    mail: string;
    // friends: string[];
  }
  
  export interface Users {
    users: User[];
  }

export interface Friend {
  userId: string;
  userName: string;
  avatar: string;
  status: string;
  // chatId: string;
} */

export interface User {
  userId: string;
  username: string;
  avatar: string;
  status: string;
  email: string; 
  lastSocketId: string; 
  friends: string[]; 
  favorites: string[];
}

export interface Users {
  users: User[];
}

export interface Friend {
  userId: string;
  userName: string;
  avatar: string;
  status: string;
}
