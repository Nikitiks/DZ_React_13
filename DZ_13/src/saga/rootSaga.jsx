import { takeLatest } from "redux-saga/effects";
import { fetchUsersRequest } from "../features/users/UsersSlice";
import { fetchPostsByUserRequest } from "../features/posts/PostsSlice";
import { fetchPostsWorker } from "./postsSaga";
import { fetchUsersWorker } from "./usersSaga";

export function* rootSaga(){
    yield takeLatest(fetchUsersRequest.type, fetchUsersWorker);
    yield takeLatest(fetchPostsByUserRequest.type, fetchPostsWorker);
}