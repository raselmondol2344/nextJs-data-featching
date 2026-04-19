import BookCard from "../components/BookCard";
const bookdata = async () =>{
    const res = await fetch("http://localhost:5000/books")
    return res.json();
}
const bookpage = async () => {
    const books = await bookdata();
    
    return (
        <div className="grid grid-cols-3 gap-5 mt-10 max-w-7xl mx-auto container">
            {
                books.map(book => <BookCard key ={book.id} book={book} ></BookCard>)
            }
        </div>
    );
};

export default bookpage;