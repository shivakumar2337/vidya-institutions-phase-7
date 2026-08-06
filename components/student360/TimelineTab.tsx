interface Props{

timeline:any[]

}

export default function TimelineTab({

timeline

}:Props){

return(

<div className="space-y-4">

{timeline.map(item=>(

<div

key={item.id}

  className="rounded-xl border border-gray-200 bg-white shadow-sm p-6"

>

<h3 className="font-semibold">

{item.title}

</h3>

<p className="text-sm text-gray-500">

{item.description}

</p>

<p className="mt-2 text-xs text-gray-400">

{new Date(item.createdAt).toLocaleString()}

</p>

</div>

))}

</div>

)

}