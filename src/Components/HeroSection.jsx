const HeroSection = () => {
    return(
        <main className="hero container">
            <div className="hero-content">
                <h1>YOUR FEET DESERVE THE BEST</h1>
                <p>Your feet deserve the best and weare here to help you with our shoes. Your feet deserve the best and weare here the help you with our shoes.</p>
                <div className="hero-btn">
                    <button>Shop Now</button>
                    <button className="sec-btn">Category</button>
                </div>
                <div className="shopping">
                    <p>Also Available on</p>
                    <div className="brand-icons">
                        <img src="Images/flipkart.png" alt="flipkart-logo"></img>
                        <img src="Images/amazon.png" alt="amazon-logo"></img>
                    </div>
                </div>
            </div>
            <div className="hero-img">
                <img src="Images/hero-image.png" alt="hero-logo"></img>
            </div>
        </main>
    )
}
export default HeroSection;