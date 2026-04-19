const getData = async() =>{
    try{
        const res = await fetch ("https://jsonplaceholder.typicode.com/posts")
        return  res.json();
    }

    catch (error){
        throw new Error ("Faild to Fetch Posts")

        
    }
}




const Postpage = async () => {
     const res = await fetch ("https://jsonplaceholder.typicode.com/posts");
     const posts = await res.json();
     const posts2 = await getData();

    return (
        <div>
            <h1>This Is Posts Page</h1>
             <h1 className="text-2xl text-green-500">Total : {posts.length}</h1> 
            <h1 className="text-4xl text-red-500">Total2 : {posts2.length}</h1>
        </div>
    );
};

export default Postpage;