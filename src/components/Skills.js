import React, { useState } from "react";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from "recharts";

function Skills() {

    const skillData = [
        { subject: 'Machine Learning', score: 80, fullMark: 100 },
        { subject: 'Python', score: 95, fullMark: 100 },
        { subject: 'Data Analysis', score: 85, fullMark: 100 },
        { subject: 'Web Dev (Django)', score: 75, fullMark: 100 },
        { subject: 'React', score: 40, fullMark: 100 },
        { subject: 'SQL', score: 95, fullMark: 100 },
    ];
    const [task, setTask] = useState("");
    const [tasks, setTasks] = useState([])
    const addTask = (e) => {
        e.preventDefault();
        setTasks([...tasks, task]);
        setTask(" ");

        //load react skills for js based projects

    }
    return (<div className='row'><div className='col-sm-6 ' ><h3 className="text-white">Skills</h3>
        <div style={{ width: '100%', height: 400, backgroundColor: '#0a0f1c' }} className="custom-card move-in">
            <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={skillData}>

                    {/* The spider web grid lines - made light grey so they show up on dark mode */}
                    <PolarGrid stroke="#6e89afff" />

                    {/* The labels around the outside (Machine Learning, Python, etc.) */}
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#91abddff', fontSize: 14 }} />

                    {/* The invisible number scale from the center to the edge */}
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />

                    {/* The actual colored shape! We use a glowing cyan/purple like your design */}
                    <Radar
                        name="My Skills"
                        dataKey="score"
                        stroke="#ad95e4ff"       /* Purple border */
                        strokeWidth={3}
                        fill="#4dc6dbff"         /* Cyan fill */
                        fillOpacity={0.5}      /* Make it slightly see-through */
                    />

                    {/* Dark Mode Tooltip for when the user hovers over a point */}
                    <Tooltip
                        contentStyle={{ backgroundColor: '#000911', borderColor: '#6182b8ff', color: '#fff' }}
                        itemStyle={{ color: '#06b6d4' }}
                    />
                </RadarChart>
            </ResponsiveContainer></div>

    </div><div className='col-sm-6'>
            <h3 className="text-white">React Projects</h3>
            <div className="project-loader">
                <div className="loader">
                    <ul className=""></ul>
                </div>
            </div>
        </div></div >)
}
export default Skills