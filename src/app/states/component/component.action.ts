// export class ToggleFavoritModal {
//     static readonly type = '[Component] Toggle Favorit Modal';
// }

export class CloseFavoritModal {
    static readonly type = '[Component] Close Favorit Modal';
}

export class ShowFavoritModal {
    static readonly type = '[Component] Show Favorit Modal';
}

export class CloseDeleteModal {
    static readonly type = '[Component] Close Delete Modal';
}

export class ShowDeleteModal {
    static readonly type = '[Component] Show Delete Modal';
}

export class ShowToast {
    static readonly type = '[Component] Show Toast';
    constructor(public message: string, public type: "success" | "error") {}
}

export class CloseToast {
    static readonly type = '[Component] Close Toast';
    constructor(public id: number) {}
}
