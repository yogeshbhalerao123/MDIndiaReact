import React, { useReducer } from "react";

export function Rcounter() {

    function counterreducer(state, action) {

        if (action === 'INC') {
            return state + 1;
        }
        else if (action === 'DEC') {
            return state - 1;
        }

        return state;
    }

    let [state, dispatch] = useReducer(counterreducer, 10);

    function inc() {
        dispatch('INC');
    }

    function dec() {
        dispatch('DEC');
    }

    return (
        <div className="container mt-5 text-center">

            <h3>Rcounter : {state}</h3>

            <button
                className="btn btn-success m-2"
                onClick={inc}
            >
                Increment
            </button>

            <button
                className="btn btn-danger m-2"
                onClick={dec}
            >
                Decrement
            </button>

        </div>
    );
}