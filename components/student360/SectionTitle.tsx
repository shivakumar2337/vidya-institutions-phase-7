interface Props{
    title:string;
}

export default function SectionTitle({title}:Props){

    return(

        <h2 className="mb-4 text-xl font-bold">

            {title}

        </h2>

    )

}