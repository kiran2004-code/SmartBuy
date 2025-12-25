import React from 'react';
import './Smart.css';

function Smart() {
    const [products, setProducts] = React.useState<any[]>([]);
    const [counts, setCounts] = React.useState<{ [key: number]: number }>({});

    const handleCountMinus = (id: number) => {
        setCounts(prev => ({
            ...prev,
            [id]: prev[id] > 1 ? prev[id] - 1 : 1
        }));
    };

    const handleCountPlus = (id: number) => {
        setCounts(prev => ({
            ...prev,
            [id]: prev[id] + 1
        }));
    }

    // React.useEffect(() => {
    //     fetch('https://dummyjson.com/products/')
    //     .then(res => res.json())
    //     .then(data =>{
            
    //         setProducts(data);
    //         const initialCounts: any = {};
    //         data.forEach((item: any) => {
    //         initialCounts[item.id] = 1;
    //         });
    //         setCounts(initialCounts);
    //     })
    //     .catch(error => console.log(error));
    // }, []);


    React.useEffect(() => {
        fetch('https://dummyjson.com/products/')
            .then(res => res.json())
            .then(data => {
                
                const productsArray = data.products || []; 
                
                setProducts(productsArray);

                const initialCounts: { [key: number]: number } = {};
                productsArray.forEach((item: any) => {
                    initialCounts[item.id] = 1;
                });
                setCounts(initialCounts);
            })
            .catch(error => console.error("Fetch error:", error));
    }, []);

    return (
        <div>
            <div className='cards'>
                {products.map((item: any) => (
                    <div className="card" key={item.id}>
                        <img className='product-image' src={item.thumbnail} alt={item.title} loading='lazy'/>
                        <h3 className='product-title' >{item.title}</h3>
                        <div className='price-items'>
                            <h3 className='product-price'>₹ {item.price * counts[item.id]}</h3>
                            <div className='item-count'>
                                <button className='count-item' onClick={() => handleCountMinus(item.id)}>-</button>
                                <p className='count' >{counts[item.id]}</p>
                                <button className='count-item' onClick={() => handleCountPlus(item.id)}>+</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        
        </div>
    );
}

export default Smart;
