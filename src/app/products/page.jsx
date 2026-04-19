import Product from "../components/Product";

const getProductData = async()=>{
    try{
        const res = await fetch("http://localhost:5000/products" ,{cache : 'force-cache'} );
        return res.json();
    }
    catch (error){
        throw new Error ("Faild to Fetch Posts");
    }
}

const Productpage = async () => {

    const products = await getProductData();
    return (
        <div>
           <div className="grid grid-cols-3 gap-5 mt-10 max-w-7xl mx-auto container">
             {
               products.map(product => <Product  key ={product.id} product ={product}>

               </Product>
              
               )
            }
           </div>
            
        </div>
    );
};

export default Productpage;