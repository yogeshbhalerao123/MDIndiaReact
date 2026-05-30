export function ChildC(){
    let product = useContext(MyContext)
    return(
        <div>
            <h3>ChildC</h3>
            <ChildD></ChildD>
        </div>
    )
}