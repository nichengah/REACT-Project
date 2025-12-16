import axios from 'axios'
import { React, useState, useEffect } from 'react';
import { Link } from "react-router-dom"
import Select from 'react-select';


const CreateTeamRoster = () => {

    const [selectedTeamID, setTeamID] = useState('');
    const [selectedUsers, setSelectedUsers] = useState([])
    const [users, setUsers] = useState([]);
    const [teams, setTeams] = useState([]);

    const handleCreateTeamRoster = (event) => {
        event.preventDefault()
        const user_id = selectedUsers.map(user => user.value);
        axios.post('http://localhost:9000/CreateTeamRoster', { team_id: selectedTeamID ,user_id})
            .catch((err) => alert('Error in Create Team Roster'))
    }

    useEffect(() => {
        axios.get('http://localhost:9000/getUsers').then((res) => setUsers(res.data))
        axios.get('http://localhost:9000/getTeam').then((res) => setTeams(res.data))
    })

    const userOptions = users.map((user) => {
        return { label: user.firstName + user.lastName, value: user._id }
    })




    return (
        <div>
            <h1 style={{ textAlign: "center" }}> Create Team Roseter</h1>
            <form className="row g-3">
                <div>
                <h3> select team:</h3>
                    <select onChange={(e) => setTeamID(e.target.value)}>
                        {teams.map((team) => <option value={team._id}>{team.team_name}</option>)}
                    </select>
                    <h3> select team members:</h3>
                    <Select
                        isMulti
                        value={selectedUsers}
                        onChange={setSelectedUsers}
                        options={userOptions}
                    />
                </div>
                <div>
                    <button type="button" onClick={(event) => handleCreateTeamRoster(event)}>
                    Create Team Roster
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
                    <Link to="/UserStory"> Go to User Story</Link>
                </div>
            </form>
        </div>

    );
};
export default CreateTeamRoster; 