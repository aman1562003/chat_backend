import React from 'react';
import '../css/Sidebar.css';
import profileImg from '../images/profile1.png';

const menu = ["Skills", "Experience", "Education", "Contact"];

export default function Sidebar({ selected, onSelect }) {
    return (
        <div className="sidebar">
            {/* Round profile image */}
            <div className="sidebar-profile-image-wrapper">
                <img
                    src={profileImg}
                    alt="Profile"
                    className="sidebar-profile-image"
                />

            </div>
            <div className="sidebar-title">
                <span role="img" aria-label="bot">mr. </span>
                Aman Bhatt
            </div>
            <div className="sidebar-title">
                <span role="img" aria-label="bot">🤖</span>
                Resume Chatbot
            </div>

            <ul>
                {menu.map(item => (
                    <li
                        key={item}
                        className={selected === item ? 'selected' : ''}
                        onClick={() => onSelect(item)}
                    >
                        {item}
                    </li>
                ))}
            </ul>
        </div>
    );
}
