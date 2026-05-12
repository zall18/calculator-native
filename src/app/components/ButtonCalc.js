export default function ButtonCalc({type, display, onNumberClick, onEqualClick}){
    

    return (
        <button className="w-full h-25 border rounded cursor-pointer hover:bg-gray-300" onClick={() => type == "equal" ? onEqualClick() : onNumberClick(display)}>{display}</button>
    )
}