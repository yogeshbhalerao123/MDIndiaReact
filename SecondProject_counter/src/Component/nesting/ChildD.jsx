import React, { useContext } from "react";
import { MyContext } from "./MyContext";
export function ChildD(){
    let product =useContext(myContext)
    return(
        <div>
            <h3>ChildD n:{procuct.id},{product.name}</h3>
          
        </div>
    )
}