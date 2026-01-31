import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { searchItems } from "./productsSlice";

export default function SearchProduct(){

    const globalSearch = useSelector(state => state.products.search);
    const [localSearch, setLocalSearch] = useState(globalSearch);

    const timer = useRef(null);
    const dispatch = useDispatch();

    useEffect(()=>{
        timer.current = setTimeout(()=>{
            dispatch(searchItems(localSearch));
        },500);

        return () =>{
            if(timer.current){
                clearTimeout(timer.current);
            };
        };
    },[localSearch,dispatch]);

    return(
        <input type="text" onChange={(e)=>setLocalSearch(e.target.value)} value={localSearch} placeholder="Search"/>
    )
}