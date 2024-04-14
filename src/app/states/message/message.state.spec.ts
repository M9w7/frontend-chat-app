// import { TestBed, waitForAsync } from '@angular/core/testing';
// import { NgxsModule, Store } from '@ngxs/store';
// import { MessageState } from './message.state';
// import { MessageAction } from './message.actions';

// describe('Message actions', () => {
//   let store: Store;

//   beforeEach(waitForAsync () => {
//     void TestBed.configureTestingModule({
//       imports: [NgxsModule.forRoot([MessageState])]
//     }).compileComponents();
//     store = TestBed.inject(Store);
//   }));

//   it('should create', () => {
//     expect(store).toBeTruthy();
//   });

//   it('should create an action and add an item', () => {
//     store.dispatch(new MessageAction('item-1'));
//     store.select(state => state.message.items).subscribe((items: string[]) => {
//       expect(items).toEqual(jasmine.objectContaining([ 'item-1' ]));
//     });
//   });

// });
