import './HomeScreen.css'
import SimpleImageSlider from "react-simple-image-slider";
import { useNavigate } from 'react-router-dom';

function HomeScreen() {
    const images = [
        { url: "src/images/image.png", className: 'image' },
        { url: "src/images/bed.png" },
        { url: "src/images/chair.png" }
    ];
    const navigate = useNavigate();

    const handleBeauty = () => {
        navigate('/beauty');
    }

    const handleDairy = () => {
        navigate('/dairy');
    }

    const handleFreshMeet = () => {
        navigate('/freshmeet');
    }

    return (
        <div>
            <div className='head'>
                <div className='head-left'>
                    <img src='src/assets/logo.svg' alt='logo' className='logo'/>
                    <h1 className='brand-name'>Smart Buy</h1>
                </div>
                <div className='head-middle'>
                    <form>
                        <input type='text' placeholder='Search...' className='search'  required/>
                        <button type='submit' className='btn'><img src='src\assets\search.png' className='search-logo'  /></button>
                    </form>
                </div>
                <div className='head-right'>
                    <button className='btn'><img src='src\assets\favorite.png' className='favorite-logo' /></button>
                    <button className='btn'><img src='src\assets\user.png' className='account-logo' /></button>
                    
                </div>
                
            </div>
            <div className='slider'>
                <SimpleImageSlider
                    width={"90%"}
                    height={500}
                    images={images}
                    showBullets={true}
                    showNavs={true}
                    autoPlay={true}
                />
            </div>

            <div>
                <div>
                    <h2 className='top-categories'>Top Categories</h2>
                </div>
                <div>
                    <div className='categories'>
                        
                        <div className='card' onClick={handleBeauty}>
                            <img src="src/images/Beauty.jpg" alt="Mascara" className='category-image' />
                            <h3 className='product-title'>Beauty</h3>
                            <h1 className='product-price'>From ₹ 9.99 </h1>
                        </div>
                        <div className='card' onClick={handleDairy}>
                            <img src="src/images/eggs.jpg" alt="Eggs" className='category-image' />
                            <h3 className='product-title'>Eggs</h3>     
                            <h1 className='product-price'>From ₹ 2.99 </h1>          
                        </div>
                        <div className='card' onClick={handleFreshMeet}>
                            <img src="src/images/FreshMeet.jpg" alt="Fresh Meet" className='category-image' />
                            <h3 className='product-title'>Fresh Meet</h3>
                            <h1 className='product-price'>From ₹ 9.99 </h1>
                        </div>
                    </div>
                    <div className='categories'>
                        
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HomeScreen;