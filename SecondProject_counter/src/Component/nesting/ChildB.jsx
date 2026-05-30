import React, { useContext } from "react";
import { MyContext } from "./MyContext";

export function ChildB() {

    let product = useContext(MyContext);

    return (

        <div className="container mt-4">

            <div className="card shadow p-4">

                <h2 className="text-primary mb-3">
                    ChildB Component
                </h2>

                <div className="alert alert-success">

                    <h5>
                        Product ID :
                        <span className="text-danger ms-2">
                            {product.id}
                        </span>
                    </h5>

                    <h5>
                        Product Name :
                        <span className="text-danger ms-2">
                            {product.name}
                        </span>
                    </h5>

                </div>

            </div>

        </div>
    );
}