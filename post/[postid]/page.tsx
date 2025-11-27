export default async function page({
    params,
    searchParams,
}: {
    params:Promise<{postid:string}>;
    searchParams:Promise<{lang?:string}>;
})
{
   const {postid}=await params;
   const{lang="en"}=await searchParams;
  if (lang==="en"){
    return(
        <div>
            <h1>{postid}/
                you are reading this post in english
            </h1>
        </div>
    )
}
else{
    return(
        <div>
            <h1>{postid}/
                you are reading this post in farsi
            </h1>
        </div>

    )
}
}