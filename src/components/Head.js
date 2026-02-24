import React from "react";
import Card from "./Card";
import Project from "./Project";

function Head() {
    return (<nav className="navbar navbar-expand-lg navbar-light bg-light custom-nav">
        <a className="navbar-brand text-white" href="#">DASFOLIO</a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbar-nav"><span></span></button>
        <div className="collapse navbar-collapse" id="navbar-nav">
            <ul className="navbar-nav ml-auto">
                <li className="nav-item">
                    <a className="nav-link" href="#">Home</a>
                </li>
                <li className="nav-item">
                    <a className="nav-link" href="#">About</a>
                </li>
                <li className="nav-item">
                    <a className="nav-link" href="#">Projects</a>
                </li>
                <li className="nav-item">
                    <a className="nav-link" href="#">Contact</a>
                </li>
            </ul>
        </div>
    </nav>)
}
export default Head