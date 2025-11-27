import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import './Navbar.css';
import logo from '../../assets/logo2 (2).png';
import view from '../../assets/view.png';
import { CoinContext } from '../../context/CoinContext';
import { Link, NavLink } from 'react-router-dom';
import Select from "react-select";

const customStyles = {
    control: (base) => ({
        ...base,
        backgroundColor: "transparent",
        borderColor: "#00eaff",
        borderWidth: "2px",
        borderRadius: "6px",
        minHeight: "38px",
        color: "white",
        boxShadow: "none",
        "&:hover": { borderColor: "#00eaff" },
    }),
    singleValue: (base) => ({
        ...base,
        color: "white",
    }),
    menu: (base) => ({
        ...base,
        backgroundColor: "#09005c",
    }),
    option: (base, state) => ({
        ...base,
        backgroundColor: state.isFocused ? "#002834" : "transparent",
        color: "white",
        cursor: "pointer",
    }),
    placeholder: (base) => ({
        ...base,
        color: "#ccc",
    }),
    indicatorSeparator: () => ({ display: "none" }),
    dropdownIndicator: (base) => ({
        ...base,
        color: "#00eaff",
    })
};

const Navbar = () => {
    const { setCurrency } = useContext(CoinContext);
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("home");
    const menuRef = useRef(null);
    const burgerRef = useRef(null);

    // useEffect(() => {
    //     const sections = document.querySelectorAll("section[id]");

    //     const onScroll = () => {
    //         let current = "home";

    //         sections.forEach(section => {
    //             const top = window.scrollY;
    //             const offset = section.offsetTop - 100;
    //             const height = section.offsetHeight;

    //             if (top >= offset && top < offset + height) {
    //                 current = section.getAttribute("id");
    //             }
    //         });

    //         setActiveSection(current);
    //     };

    //     window.addEventListener("scroll", onScroll);
    //     return () => window.removeEventListener("scroll", onScroll);
    // }, []);

    useEffect(() => {
        const sections = document.querySelectorAll("section[id]");

        const handleScroll = () => {
            sections.forEach((section) => {
                const rect = section.getBoundingClientRect();
    
            if (rect.top <= 150 && rect.bottom >= 150) {
                setActiveSection(section.id);
            }
        });
        };
    
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
        }, []);



    const OPTIONS =useMemo(
        () => [
            { value: 'usd', label: 'USD ($)' },
            { value: 'eur', label: 'EUR (€)' },
            { value: 'jpy', label: 'JPY (¥)' },
        ],
        []
    );

    const [selectedCurrency, setSelectedCurrency] = useState(OPTIONS[0]);

    // Keep CoinContext in sync when user selects a currency
    useEffect(() => {
        if (!selectedCurrency) return;
        const v = selectedCurrency.value;
        setCurrency({
            name: v,
            symbol: v === 'usd' ? '$' : v === 'eur' ? '€' : '¥',
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedCurrency]); // setCurrency comes from context; it's OK to omit in deps if stable

    useEffect(() => {
        const handler = (event) => {
            if (
                menuRef.current && 
                !menuRef.current.contains(event.target) &&
                burgerRef.current &&
                !burgerRef.current.contains(event.target)
            ) {
                setMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    useEffect(() => {
        const onScroll = () => {
            if (window.scrollY > 10) {
                document.querySelector('.navbar').classList.add('scrolled');
            } else {
                document.querySelector('.navbar').classList.remove('scrolled');
            }
        };
    
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);
    

    return (
        <div className="navbar">
            <Link to="/">
                <img src={logo} alt="" className="logo" />
            </Link>

            <ul className="nav-links">
                <li><a href="#home" className={activeSection === "home" ? "active" : ""}>Home</a></li>
                <li><a href="#features" className={activeSection === "features" ? "active" : ""}>Features</a></li>
                <li><a href="#pricing" className={activeSection === "pricing" ? "active" : ""}>Pricing</a></li>
                <li><a href="#blog" className={activeSection === "blog" ? "active" : ""}>Blog</a></li>
            </ul>

            <div className="nav-right">
                <div className='desktop-only'>
                    <div style={{ width: 140 }}>
                        <Select
                            className='react-select-container'
                            classNamePrefix="react-select"
                            value={selectedCurrency}
                            options={OPTIONS}
                            styles={customStyles}
                            // placeholder="USD"
                            onChange={(selected) => {
                                setSelectedCurrency(selected)

                                // setCurrency({
                                //     name: selected.value,
                                //     symbol: selected.value === "usd" ? "$" : 
                                //             selected.value === "eur" ? "€" : "¥"
                                // });
                            }}
                            placeholder="USD"
                            isSearchable={false}
                        />
                    </div>
                

                    {/* <select onChange={currencyHandler}>
                        <option value="usd">USD</option>
                        <option value="eur">EUR</option>
                        <option value="jpy">JPY</option>
                    </select> */}

                    <button>
                        Watchlist <img src={view} alt="" />
                    </button>
                </div>

                {/* hamburger */}
                <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
                    ☰
                </div>
            </div>

            {/* MOBILE MENU */}
            <div ref={menuRef} className={`mobile-menu ${menuOpen ? "open" : ""}`}>
                <p><a href="#home" className={activeSection === "home" ? "active" : ""} onClick={() => setMenuOpen(false)}>Home</a></p>
                <p><a href="#features" className={activeSection === "features" ? "active" : ""} onClick={() => setMenuOpen(false)}>Features</a></p>
                <p><a href="#pricing" className={activeSection === "pricing" ? "active" : ""} onClick={() => setMenuOpen(false)}>Pricing</a></p>
                <p><a href="#blog" className={activeSection === "blog" ? "active" : ""} onClick={() => setMenuOpen(false)}>Blog</a></p>


                <div style={{ width: 140 }}>
                    <Select
                        className='react-select-container'
                        classNamePrefix="react-select"
                        value={selectedCurrency}
                        options={OPTIONS}
                        styles={customStyles}
                        // placeholder="USD"
                        onChange={(selected) => {
                            setSelectedCurrency(selected)

                            // setCurrency({
                            //     name: selected.value,
                            //     symbol: selected.value === "usd" ? "$" : 
                            //             selected.value === "eur" ? "€" : "¥"
                            // });
                        }}
                        placeholder="USD"
                        isSearchable={false}
                    />
                </div>

                {/* <select className="mobile-select" onChange={currencyHandler}>
                    <option value="usd">USD</option>
                    <option value="eur">EUR</option>
                    <option value="jpy">JPY</option>
                </select> */}

                <button className="mobile-btn">
                    Watchlist <img src={view} alt="" />
                </button>
            </div>

        </div>
    );
};

export default Navbar;
