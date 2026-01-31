import {call, put} from "redux-saga/effects";
import { requestApi } from "../api/requestApi";
import { fetchUsersSuccess, fetchUsersFailure } from "../features/users/UsersSlice";

export function* fetchUsersWorker(){
    
    try{
        const users = yield call(requestApi, "/users");
        yield put(fetchUsersSuccess(users.slice(0,8)));
    }
    catch(err){
        yield put(fetchUsersFailure(err.message));
    }

}