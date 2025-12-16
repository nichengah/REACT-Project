import axios from 'axios'
import React, { useState } from 'react';
import { Link } from "react-router-dom"


const ViewTeamPage = () => {

    const [teams, setTeam] = useState([]);
    const handleViewTeamPage = () => {
        axios.get('http://localhost:9000/getTeam')
            .then((res) => {
                if (res.data) {
                    setTeam(res.data);
                    alert('View Team Successful')
                }
                else {
                    alert('Wrong Credentials')
                }
            })
            .catch((err) => alert('Error in View Team'))
    }

    return (
        <div>
            <h1 style={{ textAlign: "center" }}> View Team Page</h1>
            <form className="row g-3">
                <div >
                    <h3>
                        All Teams:
                    </h3>

                    <ol>
                        {teams.map((team, index) => (<li key={index}> {team.team_name}</li>))}

                    </ol>

                </div>
                <div class="col-6">
                    <button type="button" onClick={handleViewTeamPage}> View Team Page</button>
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
                    <Link to="/Signup"> Go to Sign up Page</Link>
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
export default ViewTeamPage; 