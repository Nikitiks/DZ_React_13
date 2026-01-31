import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from "redux-saga";
import usersReducer from '../features/users/UsersSlice';
import postsReducer from '../features/posts/PostsSlice';
import { rootSaga } from '../saga/rootSaga';

const sagaMiddleware = createSagaMiddleware();


export default configureStore({
    reducer: {
        users: usersReducer,
        posts: postsReducer,
    },

    middleware: (getDefaultMiddleware) => 
        getDefaultMiddleware({thunk: false}).concat(sagaMiddleware),
});

sagaMiddleware.run(rootSaga);