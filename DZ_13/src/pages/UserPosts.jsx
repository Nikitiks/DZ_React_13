import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchPostsByUserRequest } from "../features/posts/PostsSlice";
import Loading from "../components/Loading";
import 'bootstrap/dist/css/bootstrap.min.css';


export default function UserPosts(){

    const {userId} = useParams();
    const dispatch = useDispatch();

    useEffect(()=>{
        dispatch(fetchPostsByUserRequest(Number(userId)));
    }, [dispatch]);

    const {items, commentsCount, error, loading} = useSelector(state => state.posts);

    return(
        <div className="container mt-4 d-grid justify-content-center">
            {error && (<p className="alert alert-danger col-lg-6 col-md-8 col-sm-10 mx-auto" role="alert">error</p>)}
            {loading && (<Loading/>)}
            {!loading && items.length === 0 && !error && (
            <p className="text-muted">Not found any post.</p>)}
            {items.map(post => (
                <div key={post.id}className="card mb-3 w-100"
                style={{maxWidth: '600px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', borderRadius: '12px',}}>
                    <div className="card-body">
                        <h4 className="card-title text-primary">{post.title}</h4>
                        <p className="card-text"> {post.body}</p>
                        <div className="d-flex justify-content-between align-items-center">
                            <small className="text-muted">Comments: {commentsCount[post.id] || 0}</small>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}