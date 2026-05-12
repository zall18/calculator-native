export default function DisplayArea({display = 0}) {
    return (
        <div className="h-30 w-full">
            <input type="text" value={display} className="w-full h-full border rounded text-5xl text-right" readOnly ></input>
        </div>
    )
}