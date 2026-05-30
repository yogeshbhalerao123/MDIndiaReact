import { useState } from "react"
import { CompA } from "./CompA";
import { CompB } from "./CompB";

export function Parent(){
    let [txtdata,settextdata]=useState();
    function send(txt){
        settextdata(txt);
    }
    return(
        <div>
              <hr></hr>
              <CompA send={send}></CompA>
              <hr />
              <CompB txt={txtdata}></CompB>
        </div>
      
    )
}