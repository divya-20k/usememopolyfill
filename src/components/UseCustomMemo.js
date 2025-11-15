import { useEffect, useRef } from "react";

export default function useCustomMemo(cb , dep){
    let refernce = useRef(null);
    // refernce.current = null;
    if(refernce.current == null || !areEqual(refernce.current.dep , dep)){
        refernce.current = {
            value : cb(),
            dep
        }
    }
    useEffect(()=>{
        return ()=>{
            console.log("component unmount");
            refernce.current = null;
        }
    },[]);
    return refernce.current.value
}

function areEqual(prevDep , dep){
    if(prevDep == null){
        return false;

    }
    if(prevDep.length !== dep.length){
        return false
    }
    for(let i =0; i< dep.length ;i++){
        if(prevDep[i] !== dep[i]){
            return false;
        }
    }
    return true;
}