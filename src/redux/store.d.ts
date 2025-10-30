export declare const store: import("@reduxjs/toolkit").EnhancedStore<{
    user: import("./user/types").User;
}, import("redux").UnknownAction, import("@reduxjs/toolkit").Tuple<[import("redux").StoreEnhancer<{
    dispatch: import("redux-thunk").ThunkDispatch<{
        user: import("./user/types").User;
    }, undefined, import("redux").UnknownAction>;
}, {}>, import("redux").StoreEnhancer<{}, {}>]>>;
export type TypeRootState = ReturnType<typeof store.getState>;
