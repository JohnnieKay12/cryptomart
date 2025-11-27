import React, { useContext, useEffect, useState } from 'react'
import './Home.css'
import { CoinContext } from '../../context/CoinContext'
import { Link } from 'react-router-dom'

const Home = () => {

    const {allCoin, currency} = useContext(CoinContext);
    const [displayCoin, setDisplayCoin] = useState([]);
    const [input, setInput] = useState('');

    const inputHandler = (event)=>{
        setInput(event.target.value);
        if(event.target.value === ""){
            setDisplayCoin(allCoin);
        }
    }

    const searchHandler = async (event)=>{
        event.preventDefault();
        const coins = await allCoin.filter((item)=>{
            return item.name.toLowerCase().includes(input.toLowerCase())
        })
        setDisplayCoin(coins);
    }

    useEffect(()=>{
        setDisplayCoin(allCoin);
    },[allCoin])

    return (
        <>
        <section id='home'>
            <div className='home'>
                <div className='hero'>
                    <h1>Largest <br/> Crypto Marketplace</h1>
                    <p>Welcome to the world's largest cryptocurrency marketplace. Track real-time prices, market trends, and the latest updates from the world of cryptocurrency, all in one place.</p> <br/>

                    <p>Click the coin to view details</p>
                    <form onSubmit={searchHandler}>

                        <input onChange={inputHandler} list='coinlist' value={input} type='text' placeholder='Search crypto...' required/>

                        <datalist id='coinlist'>
                            {allCoin.map((item, index)=>(<option key={index} value={item.name}/>))}
                        </datalist>

                        <button type='submit'>Search</button>
                    </form>
                </div>
                <div className='crypto-table'>
                    <div className='table-layout'>
                        <p>#</p>
                        <p>Coins</p>
                        <p>Price</p>
                        <p style={{textAlign:"center"}}>24H Change</p>
                        <p className='market-cap'>Market Cap</p>
                    </div>
                    {
                        displayCoin.slice(0,10).map((item, index)=>(
                            <Link to={`/coin/${item.id}`} className='table-layout' key={index}>
                                <p>{item.market_cap_rank}</p>
                                <div>
                                    <img src={item.image} alt='' />
                                    <p>{item.name + " - " + item.symbol}</p>
                                </div>
                                <p>{currency.symbol} {item.current_price.toLocaleString()}</p>
                                <p className={item.price_change_percentage_24h>0?"green":"red"}>
                                    {Math.floor(item.price_change_percentage_24h*100)/100}</p>
                                <p className='market-cap'>{currency.symbol} {item.market_cap.toLocaleString()}</p>
                            </Link>
                        ))
                    }

                </div>
            </div>
        </section>

            {/* FEATURES SECTION */}

            <section id="features">
                <div className="features">
                    <h2>Features</h2>
                    <p className="features-subtitle">
                        Everything you need to explore, track, and stay ahead in the crypto world.
                    </p>

                    <div className="features-grid">

                        <div className="feature-card">
                            <span className="feature-icon">📈</span>
                            <h3>Real-Time Price Tracking</h3>
                            <p>Monitor live cryptocurrency prices refreshed with high-speed market data.</p>
                        </div>

                        <div className="feature-card">
                            <span className="feature-icon">📊</span>
                            <h3>Market Trends & Insights</h3>
                            <p>Analyze daily, weekly, and monthly market movements with accurate metrics.</p>
                        </div>

                        <div className="feature-card">
                            <span className="feature-icon">⭐</span>
                            <h3>Personal Watchlist</h3>
                            <p>Save your favorite cryptocurrencies and get quick access anytime.</p>
                        </div>

                        <div className="feature-card">
                            <span className="feature-icon">🔒</span>
                            <h3>Secure & Trusted Data</h3>
                            <p>Reliable market information powered by top-tier crypto data providers.</p>
                        </div>

                        <div className="feature-card">
                            <span className="feature-icon">⚡</span>
                            <h3>Fast Search System</h3>
                            <p>Find any coin instantly using our optimized global search engine.</p>
                        </div>

                        <div className="feature-card">
                            <span className="feature-icon">🌍</span>
                            <h3>Multiple Currency Support</h3>
                            <p>View crypto prices in different currencies like USD, EUR, JPY and more.</p>
                        </div>

                    </div>
                </div>
            </section>

            {/* PRICING SECTION */}

            <section id="pricing">
                <div className="pricing">
                    <h2>Pricing</h2>
                    <p className="pricing-subtitle">
                        Choose a plan that fits your crypto analysis needs. Simple, transparent, and flexible.
                    </p>

                    <div className="pricing-grid">

                        {/* FREE PLAN */}
                        <div className="pricing-card">
                            <h3>Free</h3>
                            <p className="price">$0 <span>/ month</span></p>

                            <ul className="pricing-features">
                                <li>✔ Real-time prices</li>
                                <li>✔ Market insights</li>
                                <li>✔ Basic search</li>
                                <li className="disabled">✖ Watchlist</li>
                                <li className="disabled">✖ Currency converter</li>
                            </ul>

                            <button className="pricing-btn">Get Started</button>
                        </div>

                        {/* MOST POPULAR PLAN */}
                        <div className="pricing-card popular">
                            <div className="tag">Most Popular</div>
                            <h3>Pro</h3>
                            <p className="price">$12 <span>/ month</span></p>

                            <ul className="pricing-features">
                                <li>✔ Real-time prices</li>
                                <li>✔ Market insights</li>
                                <li>✔ Watchlist</li>
                                <li>✔ Currency converter</li>
                                <li>✔ Price alerts</li>
                            </ul>

                            <button className="pricing-btn active">Subscribe</button>
                        </div>

                        {/* PREMIUM PLAN */}
                        <div className="pricing-card">
                            <h3>Premium</h3>
                            <p className="price">$29 <span>/ month</span></p>

                            <ul className="pricing-features">
                                <li>✔ Everything in Pro</li>
                                <li>✔ Unlimited watchlist</li>
                                <li>✔ Advanced analytics</li>
                                <li>✔ Export market data</li>
                                <li>✔ Priority support</li>
                            </ul>

                            <button className="pricing-btn">Upgrade</button>
                        </div>

                    </div>
                </div>
            </section>
            

            {/* Blog Section */}

            <section id="blog">
                <div className="blog">
                    <h2>Latest From Our Blog</h2>
                    <p className="blog-subtitle">
                        Stay informed with the latest crypto insights, tutorials, market updates, and expert guides.
                    </p>

                    <div className="blog-grid">

                        {/* BLOG 1 */}
                        <div className="blog-card">
                            <div className="blog-img"></div>
                            <div className="blog-content">
                                <span className="blog-tag">Market Update</span>
                                <h3>Bitcoin Hits New Highs — What This Means for Investors</h3>
                                <p>
                                    Bitcoin has moved strongly in the last 24 hours. We break down what’s driving the surge and what analysts expect next.
                                </p>
                                <button className="blog-btn">Read More</button>
                            </div>
                        </div>

                        {/* BLOG 2 */}
                        <div className="blog-card">
                            <div className="blog-img img2"></div>
                            <div className="blog-content">
                                <span className="blog-tag">Crypto Guide</span>
                                <h3>How to Create a Successful Crypto Watchlist</h3>
                                <p>
                                    Learn the smartest way to track your favorite coins and make better investment decisions using our watchlist strategy.
                                </p>
                                <button className="blog-btn">Read More</button>
                            </div>
                        </div>

                        {/* BLOG 3 */}
                        <div className="blog-card">
                            <div className="blog-img img3"></div>
                            <div className="blog-content">
                                <span className="blog-tag">Beginners</span>
                                <h3>Understanding Market Trends in 5 Simple Steps</h3>
                                <p>
                                    New to trading? Here are five easy ways to understand crypto price movements and avoid rookie mistakes.
                                </p>
                                <button className="blog-btn">Read More</button>
                            </div>
                        </div>

                    </div>

                    <button className="blog-view-all">View All Articles</button>
                </div>
            </section>
        </>

    )
}

export default Home
