

const bookDetails = async({params}) => {
    const {bookId} = await params;

    const res = await fetch (`http://localhost:5000/books/${bookId}`)
    const {title, price, author, category, description} = await res.json();
    return ( 
        <div>
            <h1>BookId : {bookId}</h1>
            <h1> {title}</h1>
            <h1> {price}</h1>
            <h1> {author}</h1>
            <h1> {category}</h1>
            
        </div>
    );
};

export default bookDetails;