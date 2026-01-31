import {createSlice} from '@reduxjs/toolkit';

const postsSlice = createSlice({
    name: 'posts',
    
    initialState: {
        items: [],
        commentsCount: {},
        loading: false,
        error: null,
    },

    reducers:{

        fetchPostsByUserRequest: (state)=>{
            state.loading = true;
            state.error = null;
        },
        fetchPostsSuccess: (state,action) => {
            state.loading = false;
            state.items = action.payload;
        },
        fetchPostsFailure: (state,action) => {
            state.loading = false;
            state.error = action.payload;
        },
        
        fetchCommentsByPostSuccess: (state,action)=>{
            state.commentsCount = action.payload;
        },

    },
});

export const {fetchPostsByUserRequest, fetchPostsSuccess, fetchPostsFailure, fetchCommentsByPostSuccess} = postsSlice.actions;

export default postsSlice.reducer;