const fruits = Array.from({length:40},(_, index)=>({
    id: index + 1 ,
    name:`fruit ${index + 1}`
}));
export default async function Fruits({searchParams}:{searchParams:Promise<{page?:string}>;
}){
    const pageNumberInstring = (await searchParams).page;
    const pageNumber= Number(pageNumberInstring)||1;
    const itemsperPage =6;
    

    const start =(pageNumber -1)* itemsperPage;
    const end =start + itemsperPage;
    const items = fruits.slice(start,end);
    return(
        <div className="h-screen w-full  text-black font-bold flex justify-evenly items-center">
{items.map(fruit=>(
    <h1 key={fruit.id} className="font-bold rounded-md p-8 text-white bg-gray-500 text-2xl">{fruit.name}</h1>
))}
        </div>
    );

}