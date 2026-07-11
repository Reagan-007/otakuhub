export default function Characters({
 characters
}:{
 characters:any[]
}){


return(

<section className="mt-12">


<h2 className="
text-3xl
font-bold
mb-6
text-purple-500
">

Characters

</h2>



<div className="
flex
gap-6
overflow-x-auto
pb-4
">


{characters.map((item:any)=>(


<div
key={item.node.name.full}
className="
min-w-[150px]
bg-zinc-900
rounded-xl
overflow-hidden
"
>


<img

src={item.node.image.large}

className="
w-full
h-48
object-cover
"

/>


<div className="p-3">


<p className="font-bold">

{item.node.name.full}

</p>


<p className="text-gray-400 text-sm">

{item.role}

</p>


</div>


</div>


))}



</div>


</section>

);

}