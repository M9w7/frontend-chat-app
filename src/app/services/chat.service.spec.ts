import { TestBed } from '@angular/core/testing';
import { ChatService } from './chat.service';
import { Chat } from '../models/chat.model';

describe('ChatService', () => {
  let service: ChatService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ChatService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

    it('should get chats', async () => {
      const chats = await service.getChats();
      expect(chats).toBeTruthy();
      expect(chats.chats.length).toBeGreaterThan(0);
    });

    it('should create a chat', async () => {
      const newChat: Chat = {
        chat_id: 'new_chat_id',
        participant_ids: ['participant_id1', 'participant_id2'], 
        last_message: {
          message_id: '',
          chat_id: '',
          sender_id: '',
          reciever_id: '',
          timestamp: new Date(),
          type: 'text',
          content: ''
        },
      };
      const chat = await service.createChat(newChat);
      expect(chat).toEqual(newChat);
    });
  });

    /*
    it('should update a chat', async () => {
      const updatedChat = {
        chat_id: 'chat_id',
        // Add other updated chat properties here
      };
      const chat = await service.updateChat('chat_id', updatedChat);
      expect(chat).toEqual(updatedChat);
    });

    it('should delete a chat', async () => {
      const result = await service.deleteChat('chat_id');
      expect(result).toBe(true);
    });
  });

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ChatService);
  });

  it('should update a chat', async () => {
    const updatedChat = {
      chat_id: 'chat_id',
      // Add other updated chat properties here
    };
    const chat = await service.updateChat('chat_id', updatedChat);
    expect(chat).toEqual(updatedChat);
  });

  it('should delete a chat', async () => {
    const result = await service.deleteChat('chat_id');
    expect(result).toBe(true);
  });

*/