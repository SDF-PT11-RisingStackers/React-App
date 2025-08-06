function ProductList(){
    const products=[
        {id:1,product:"Books"},
        {id:2,product:"Pens"},
        {id:3,product:"Stickers"},
        {id:4,product:"Pencils"}
    ];
    function handleClick(productName){
        alert(`You clicked on ${productName}`);

    }
    function handleMouseOver(productName){
        console.log(`Hovering over :${productName}`)
    }
    function handleChange(event){
        console.log("You typed:",event.target.value)

    }
    function handleSubmit(event){
        event.preventDefault()
        alert("Form Submitted successfully")
    }
    return(
        <>
            <h3>List of Products</h3>
            <ul>
                {products.map((product)=>(
                    <li key={product.id} onClick={()=>handleClick(product.product)} style={{cursor:"pointer"}}
                    onMouseOver={()=>handleMouseOver(product.product)}>{product.product}</li>
                ))}
            </ul>
            <input type="text" placeholder ="Type here " onChange={handleChange}></input>
            <form onSubmit={handleSubmit}>
                <button type="submit">Submit</button>

            </form>
        </>
    )
}
export default ProductList