import {Outlet, Link, Navigate} from "react-router-dom";
import {useSelector, useDispatch} from "react-redux";
import { useEffect } from "react";
import { fetchUsersRequest } from "../features/users/UsersSlice";
import 'bootstrap/dist/css/bootstrap.min.css';
import Loading from "../components/Loading";

export default function Dashboard(){

    const dispatch = useDispatch();
    useEffect(()=>{
        dispatch(fetchUsersRequest());
    },[dispatch]);

    const {items, error, loading} = useSelector(state => state.users);

    return(
        <div className="d-flex">
            <div className="d-grid gap-3 p-3" style={{ width: "250px", height:"200px", marginTop:"10%" }}>
                {error && (<p className="alert alert-danger col-lg-6 col-md-8 col-sm-10 mx-auto" role="alert">error</p>)}
                {loading && (<Loading/>)}
                {items.map(user => (
                    <Link key={user.id} to={"/dashboard/"+user.id} className="btn btn-primary" onClick={()=>Navigate("/dashboard")}>
                        {user.name}
                    </Link>
                ))}
            </div>

            <div style={{ flex: 1 }}>
                <Outlet/>
            </div>
        </div>

    )
}