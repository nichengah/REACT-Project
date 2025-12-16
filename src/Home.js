import axios from 'axios'
import { React, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from "react-router-dom"

const Home = () => {

    //const [user_id, setUsersID] = useState([]);
    const [project, setProjects] = useState([]);
    const [stories, setStories] = useState([]);
    const [teams, setTeams] = useState([]);

    const navigate = useNavigate();
    const loggedInUserName = localStorage.getItem('loggedInUserName');
    const loggedInUser = localStorage.getItem('loggedInUser');
    const handleSignOut = (event) => {
        event.preventDefault()
        localStorage.clear()
        navigate("/Login");
    }


    useEffect(() => {
        const userid = localStorage.getItem('loggedInUser');
        axios.get('http://localhost:9000/getTeams', { params: { user_id: userid } }).then((res) => setTeams(res.data));
    }, [])

    useEffect(() => {
        const userid = localStorage.getItem('loggedInUser');
        axios.get('http://localhost:9000/getProject', { params: { user_id: userid } }).then((res) => {
            setProjects(res.data)
 //           console.log(res.data)
        });
    }, [])

    useEffect(() => {
        const userid = localStorage.getItem('loggedInUser');
        axios.get('http://localhost:9000/getUserStories', { params: { user_id: userid } }).then((res) => {
            setStories(res.data)
            console.log(res.data)
        });
    }, [])


    return (
        <div>
            <div>
                {loggedInUserName != null && <p> {"Welcome! " + loggedInUserName}</p>}
            </div>

            <div>
                {loggedInUser == null &&
                    <p className="text-center">
                        Already have an account? <Link to="/login">Login</Link>
                    </p>
                }
            </div>

            <div>
                <h3>Your Teams:</h3>
                {teams.map((team) => {
                    return <Link to={`/team/${team._id}`}><li><ul>{team.team_name}</ul></li></Link>
                })}
            </div>

            <div>
                <h3>Projects: </h3>
                {project.map((projects) => {
                    return <li><ul>{projects.proj_name}</ul></li>
                })}
            </div>

            <div>
                <h3>User Stories:</h3>
                {stories.map((stories) => {
                    return <li><ul>{stories.user_story}</ul></li>
                })}
            </div>


            <div>
                <Link to="/CreateTeamPage"> Go to Create Team Page</Link>
            </div>


            <div>
                <Link to="/CreateProjectPage"> Go to Create Project Page</Link>
            </div>

            <div>
                <Link to="/ViewTeamPage"> Go to View Team Page</Link>
            </div>

            <div>
                <Link to="/ViewProjectPage"> Go to View Project Page</Link>
            </div>

            <div>
                <Link to="/Signup"> Go to Sign up Page</Link>
            </div>

            <div>
                <Link to="/CreateTeamRoster"> Go to Creat Team Roster</Link>
            </div>

            <div>
                <Link to="/UserStory"> Go to User Story</Link>
            </div>
            <div>
                {loggedInUser != null && <button type="button" onClick={(event) => {
                    handleSignOut(event)
                }}>Sign Out</button>
                }
            </div>
        </div>

    );


}
export default Home; 