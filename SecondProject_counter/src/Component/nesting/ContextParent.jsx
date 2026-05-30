import React from "react";
import { MyContext } from "./MyContext";
import { ChildA } from "./ChildA";
import { ChildB } from "./ChildB";

export function ContextParent() {

    let product = {
        id: "P1",
        name: "Mouse"
    };

    return (
        <div>

            <h3>Context Parent</h3>

            <MyContext.Provider value={product}>

                <ChildA />
                 <ChildB></ChildB>
            </MyContext.Provider>

        </div>
    );
}