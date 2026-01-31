import {call, put, all} from "redux-saga/effects";
import { requestApi } from "../api/requestApi";
import { fetchPostsSuccess, fetchPostsFailure, fetchCommentsByPostSuccess } from "../features/posts/PostsSlice";

export function* fetchPostsWorker(action){

    const userId = action.payload;

    try{
        const posts = yield call(requestApi, "/posts?userId="+userId);

        const fivePosts = posts.slice(0,5);

        yield put(fetchPostsSuccess(fivePosts));

        const comments = yield all(fivePosts.map(p=>
                call(requestApi, `/comments?postId=${p.id}`)));
        
        const counts = {};

        fivePosts.forEach((p,i) => counts[p.id] = comments[i].length );

        yield put(fetchCommentsByPostSuccess(counts))
    }
    catch(err){
        yield put(fetchPostsFailure(err.message));
    }
    
}
