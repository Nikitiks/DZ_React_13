import { Spinner } from "react-bootstrap";
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Loading(){
    return(
        <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
            <Spinner style={{width: '5rem',  height: '5rem', }} animation="border" variant="success" >
                <span className="visually-hidden">loading...</span>
            </Spinner>
        </div>
    );
}