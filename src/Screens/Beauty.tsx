import React from 'react'
import './Beauty.css'

function Beauty() {
    const [beautyProducts, setBeautyProducts] = React.useState<any[]>([]);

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

    React.useEffect(() => {
        fetch('https://dummyjson.com/products/')
            .then(res => res.json())
            .then(data => {
                const allProducts = data.products;
                const beautyProduc = allProducts.filter((beauty: any) => beauty.tags?.includes('beauty'))
                setBeautyProducts(beautyProduc);
                const productsArray = data.products || [];
                const initialCounts: { [key: number]: number } = {};
                productsArray.forEach((item: any) => {
                    initialCounts[item.id] = 1;
                });
                setCounts(initialCounts);
            })
            .catch(error => console.log(error));
    }, []);

    return (
        <div>
            <h1 className='product-tag-name'>Beauty Products</h1>
            <div className='cards' >
                {beautyProducts.map((item: any) => (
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
    )
}

export default Beauty