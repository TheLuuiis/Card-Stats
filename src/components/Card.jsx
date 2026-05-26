import '../css/components/Card.css';

const Card = () => {
    return (  
        <div className="container__card">
            <div className="description__card">
                <h1>
                    Get <span>insights</span> that
                    help your business grow.
                </h1>
                <p>
                    Discover the benefits of data analytics and make better decisions regarding revenue, customer experience, and overall efficiency.
                </p>
                <div className="container__stats">
                    <div className="stats">
                        <span>10k+</span>
                        <sub>Companies</sub>
                    </div>
                    <div className="stats">
                        <span>314</span>
                        <sub>Templates</sub>
                    </div>
                    <div className="stats">
                        <span>12M+</span>
                        <sub>Queries</sub>
                    </div>
                </div>
            </div>
            <div className="img">

            </div>
        </div>
    );
}
 
export default Card;