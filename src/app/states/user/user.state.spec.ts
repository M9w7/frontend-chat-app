// import { TestBed, waitForAsync } from '@angular/core/testing';
// import { NgxsModule, Store } from '@ngxs/store';
// import { UserState } from './user.state';
// import { UserAction } from './user.actions';

// describe('User actions', () => {
//   let store: Store;

//   beforeEach(waitForAsync () => {
//     void TestBed.configureTestingModule({
//       imports: [NgxsModule.forRoot([UserState])]
//     }).compileComponents();
//     store = TestBed.inject(Store);
//   }));

//   it('should create', () => {
//     expect(store).toBeTruthy();
//   });

//   it('should create an action and add an item', () => {
//     store.dispatch(new UserAction('item-1'));
//     store.select(state => state.user.items).subscribe((items: string[]) => {
//       expect(items).toEqual(jasmine.objectContaining([ 'item-1' ]));
//     });
//   });

// });
