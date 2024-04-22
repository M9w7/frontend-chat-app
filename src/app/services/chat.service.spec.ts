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
        chatId: 'new_chatId',
        participant_ids: ['participant_id1', 'participant_id2'], 
        last_message: {
          messageId: '',
          chatId: '',
          senderId: '',
          recieverId: '',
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
        chatId: 'chatId',
        // Add other updated chat properties here
      };
      const chat = await service.updateChat('chatId', updatedChat);
      expect(chat).toEqual(updatedChat);
    });

    it('should delete a chat', async () => {
      const result = await service.deleteChat('chatId');
      expect(result).toBe(true);
    });
  });

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ChatService);
  });

  it('should update a chat', async () => {
    const updatedChat = {
      chatId: 'chatId',
      // Add other updated chat properties here
    };
    const chat = await service.updateChat('chatId', updatedChat);
    expect(chat).toEqual(updatedChat);
  });

  it('should delete a chat', async () => {
    const result = await service.deleteChat('chatId');
    expect(result).toBe(true);
  });

*/