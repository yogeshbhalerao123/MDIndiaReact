import { useRef } from "react";

export function CompA(props){
    let dataref=useRef();

    return(
        <div>
            <h3>Comp A</h3>
            <input type="text" name="data" ref={dataref}></input>
            <button onClick={()=>props.send(dataref.current.value)}>Send</button>
        </div>
    )
}