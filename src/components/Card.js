import React from "react";
import { useState, useEffect } from "react";
import profile from "./assets/profile/passport.jpg"


function Card() {
    const [Name, setName] = useState({ reveal: "click Me" });
    useEffect(() => {
        let i = 0;
        const text = "Daswadayalan Myladumparai Deenadayalan\nAspiring Data Scientist \n I am a passionate and results-oriented individual with a strong foundation in computer science and a keen interest in leveraging data to drive business decisions. With hands-on experience in data analysis, machine learning, and software development, I am eager to contribute to innovative projects and grow as a data professional.";
        const delay = 100;
        var output = "";
        const typewriter = setInterval(() => {
            console.log(text.length);
            if (i < text.length) {
                output += text[i];
                i++;
                setName({ reveal: output });
            } else {
                clearInterval(typewriter);
            }
        }, delay);




    }, []);


    const prompter = () => {

    }

    return (<div className="card bg-light mt-3 card-box-shadow custom-card  " >
        <div className="Name card-body" onClick={prompter} >
            <div className="row">
                <div className="col-sm-2">
                    <img src={profile} alt="profile" className="img-fluid m-3" />
                    <span className="text-red"></span>
                </div>
                <div className="col-sm-10">
                    <h3 className="text-white"><span>{Name.reveal}</span><span className="blinks">|</span></h3>
                </div>
            </div>
        </div>
    </div >)
}
export default Card