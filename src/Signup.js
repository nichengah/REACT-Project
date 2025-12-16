

import axios from 'axios'
import React, { useState } from 'react';
import { Link } from "react-router-dom"
const Signup = () => {

    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const handleSignUp = (event, firstName, lastName, username, password) => {
        axios.post('http://localhost:9000/createUser', { firstName, lastName, username, password })
            .catch((err) => alert('Error in Signing Up'))
    }


    return (
        <div>
            <h1 style={{ textAlign: "center" }}> Signup</h1>
            <form class="row g-3">
                <div class="col-6">
                    <label for="firstName">First Name</label>
                    <input
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                    />
                </div>
                <div class="col-6">
                    <label for="lastName">Last Name</label>
                    <input
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                    />
                </div>
                <div class="col-8">
                    <label for="userId">User ID</label>
                    <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                </div>
                <div class="col-8">
                    <label for="passWord">Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
                <div class="col-6">
                    <button type="button" onClick={(event) => handleSignUp(event, firstName, lastName, username, password)}>
                        Signup
                    </button>
                </div>
                <div>
                    <Link to="/Login"> Login</Link>
                </div>
                <div>
                    <Link to="/CreateProjectPage"> Go to Create Project Page</Link>
                </div>

                <div>
                    <Link to="/CreateTeamPage">Go to Create Team Page</Link>
                </div>

                <div>
                    <Link to="/ViewProjectPage"> Go to View Project Page</Link>
                </div>

                <div>
                    <Link to="/ViewTeamPage"> Go to View Team Page</Link>
                </div>

                <div>
                    <Link to="/CreateTeamRoster"> Go to Creat Team Roster</Link>
                </div>

                <div>
                    <Link to="/UserStory"> Go to User Story</Link>
                </div>
            </form>
        </div>

    );
};
export default Signup; 