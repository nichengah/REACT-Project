import axios from 'axios'
import React, { useState } from 'react';
import { Link } from "react-router-dom"


const CreateTeamPage = () => {

    const [team_name, setTeam] = useState('');

    const handleCreateTeamPage = (event, team_name) => {
        axios.post('http://localhost:9000/createTeam', { team_name })
            .catch((err) => alert('Error in Create Teams'))
    }


    return (
        <div>
            <h1 style={{ textAlign: "center" }}> Create Team Page</h1>
            <form className="row g-3">
                <div >
                    <label for="Team">Team</label>
                    <input
                        type="text"
                        value={team_name}
                        onChange={(e) => setTeam(e.target.value)}
                    />
                </div>
                <div>
                    <button type="button" onClick={(event) => handleCreateTeamPage(event, team_name)}>
                        Create Team Page
                    </button>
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
            </form>
        </div>

    );
};
export default CreateTeamPage; 