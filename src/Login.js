import { Link } from "react-router-dom"
import { React, useState } from "react";
import { useNavigate } from 'react-router-dom';
import axios from 'axios'


const Login = () => {

    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');


    const handleLogin = (event, username, password) => {
        event.preventDefault()
        axios.get('http://localhost:9000/getUser', { params: { username, password } })
            .then((res) => {
                if (res.data) {
                    alert('Login Successful')
                    localStorage.clear()
                    console.log(res.data)
                    localStorage.setItem('loggedInUser', res.data._id)
                    localStorage.setItem('loggedInUserName', res.data.username)
                    navigate("/Home");
                }
                else {
                    alert('Wrong Credentials')
                }
            })
            .catch((err) => alert('Error in Login'))
    }
    return (
        <div>
            <h1 style={{ textAlign: "center" }}> Login</h1>
            <form class="row g-3">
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
                    <button type="button" onClick={(event) => {
                        handleLogin(event, username, password)
                    }}>Login</button>
                </div>
                <div>
                    <Link to="/Signup">Signup</Link>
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
export default Login; 