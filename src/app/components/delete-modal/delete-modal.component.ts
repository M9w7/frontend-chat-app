import { Component } from '@angular/core';
import { Store } from '@ngxs/store';
import { InstanceOptions, Modal, ModalInterface, ModalOptions } from 'flowbite';
import { Socket } from 'socket.io-client';
import { Chat } from 'src/app/models/chat.model';
import { ChatState } from 'src/app/states/chat/chat.state';
import { CloseDeleteModal } from 'src/app/states/component/component.action';
import { ComponentState } from 'src/app/states/component/component.state';
import { ChatEventActions } from 'src/app/states/socket/socket.actions';
import { UserState } from 'src/app/states/user/user.state';
import { ActionButtonComponent } from '../action-button/action-button.component';

@Component({
  selector: 'app-delete-modal',
  standalone: true,
  imports: [ActionButtonComponent],
  templateUrl: './delete-modal.component.html',
  styleUrl: './delete-modal.component.css'
})
export class DeleteModalComponent {
  private modal: ModalInterface | null = null ;
  public chatToDelete: Chat | null = null;
  public nameOfChatToDelete: string = "";
  

  constructor(private store: Store) { }


  ngOnInit() {
    const modalOptions: ModalOptions = {
      backdrop: 'dynamic',
      backdropClasses:
          'bg-gray-900/50 dark:bg-gray-900/80 fixed inset-0 z-40',
      closable: true,
      onHide: () => {
          this.store.dispatch(new CloseDeleteModal());
      },
      onShow: () => {
          this.chatToDelete = this.store.selectSnapshot(ChatState.getSelectedChat);
          this.nameOfChatToDelete = this.store.selectSnapshot(UserState.getSelectedFriend)?.username || "Error-Fetching-Chat-Name";
          console.log('modal is shown');
      },
      onToggle: () => {
          console.log('modal has been toggled');
      },

    };

    const $modalElement: HTMLElement = document.getElementById('delete-modal') as HTMLElement;
    const instanceOptions: InstanceOptions = {
      id: 'delete-modal',
      override: true
    };
  
    this.modal = new Modal($modalElement, modalOptions, instanceOptions);

    this.closeModal();
  
    this.store.select(ComponentState.getDeleteModal).subscribe((deleteModal: boolean) => {
      if (deleteModal) {
        this.modal?.show();
      } else {
        this.modal?.hide();
      }
      })
    }

    
    closeModal() {
      if (this.modal) {
        this.modal.hide();
      }
    }

    deleteChat() {
      const payload: any = {
        chat: this.chatToDelete,
        senderId: this.store.selectSnapshot(UserState.getMyUser).userId,
        receiverId: this.store.selectSnapshot(UserState.getSelectedFriend)?.userId
      }
      this.store.dispatch(new ChatEventActions.Delete(payload));
      this.closeModal();
    }
}


