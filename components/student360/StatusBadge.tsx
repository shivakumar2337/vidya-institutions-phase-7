interface Props{

status:string;

}

export default function StatusBadge({

status

}:Props){

const colors:any={

ACTIVE:"bg-green-100 text-green-700",

NEW:"bg-blue-100 text-blue-700",

ON_HOLD:"bg-yellow-100 text-yellow-700",

COMPLETED:"bg-purple-100 text-purple-700",

DROPPED:"bg-red-100 text-red-700",

SUSPENDED:"bg-gray-200"

};

return(

<span

className={`rounded-full px-3 py-1 text-sm font-medium ${colors[status]}`}

>

{status}

</span>

);

}