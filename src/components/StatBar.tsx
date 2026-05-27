type Props = {

    label:string
    
    value:number
    
    max:number
    
    };
    
    export default function StatBar({
    
    label,
    
    value,
    
    max
    
    }:Props){
    
    const width=
    
    Math.max(
    0,
    Math.min(
    100,
    (value/max)*100
    )
    );
    
    return(
    
    <div
    className="
    mb-4
    "
    >
    
    <div
    className="
    flex
    justify-between
    "
    >
    
    <span>
    
    {label}
    
    </span>
    
    <span>
    
    {value}
    
    </span>
    
    </div>
    
    <div
    className="
    h-4
    bg-gray-200
    rounded
    "
    >
    
    <div
    
    style={{
    
    width:
    `${width}%`
    
    }}
    
    className="
    h-full
    bg-black
    rounded
    "
    
    />
    
    </div>
    
    </div>
    
    );
    
    }