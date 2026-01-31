import {createSlice} from '@reduxjs/toolkit';

const usersSlice = createSlice({
    name: 'users',

    initialState: {
        items: [],
        loading: false,
        error: null,
    },

    reducers:{

        fetchUsersRequest: (state)=>{
            state.loading = true;
            state.error = null;
        },
        fetchUsersSuccess: (state,action) => {
            state.loading = false;
            state.items = action.payload;
        },
        fetchUsersFailure: (state,action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});


export const {fetchUsersRequest, fetchUsersSuccess, fetchUsersFailure} = usersSlice.actions;

export default usersSlice.reducer;