import { Link } from "react-router-dom"
import axios from 'axios'
import { React, useState, useEffect } from 'react';

const CreateProjectPage = () => {

    const [proj_name, setProjectName] = useState('');
    const [proj_desc, setProjectDescription] = useState('');
    const [prod_owner_id, setProductOwner] = useState('');
    const [mgr_id, setManager] = useState('');
    const [team_id, setTeam] = useState('');
    const [users, setUsers] = useState([]);
    const [teams, setTeams] = useState([]);



    const handleCreateProject = (event, proj_name, proj_desc, prod_owner_id, mgr_id, team_id) => {
        event.preventDefault()
        axios.post('http://localhost:9000/createProject', { proj_name, proj_desc, prod_owner_id, mgr_id, team_id })
            .catch((err) => alert('Error in Creating project'))
    }

    useEffect(() => {
        axios.get('http://localhost:9000/getUsers')
            .then(function (response) {
                setUsers(response.data)
            })
            .catch(function (error) {
                console.log(error);
            })
    }, []);

    useEffect(() => {
        axios.get('http://localhost:9000/getTeam')
            .then(function (response) {
                setTeams(response.data)
            })
            .catch(function (error) {
                console.log(error);
            })
    }, []);

    return (
        <div>
            <h1 style={{ textAlign: "center" }}> Create Project Page</h1>
            <form className="row g-3">
                <div className="col-8 d-flex">
                    <label for="proj_name" className="me-3">Name </label>
                    <input
                        type="text"
                        value={proj_name}
                        onChange={(e) => setProjectName(e.target.value)}
                    />
                </div>
                <div className="col-8 d-flex align-items-center">
                    <label for="proj_desc" className="me-3">Description </label>
                    <textarea
                        id="proj_desc"
                        value={proj_desc}
                        onChange={(e) => setProjectDescription(e.target.value)}
                        rows="4"
                        cols="50"

                    />
                </div>

                <div className="col-8">
                    {/* <label for="prod_owner_id">Product Owner</label> */}

                    <select onChange={(e) => setProductOwner(e.target.value)} value={prod_owner_id}>
                        <option value="">Select Product Owner</option>
                        {users.map((user, index) => {
                            return <option key={index} value={user._id}>
                                {user.firstName} {user.lastName}
                            </option>
                        })
                        }
                    </select>


                </div>

                <div className="col-8">
                    {/* <label for="mgr_id">Select Manager</label> */}
                    <select onChange={(e) => setManager(e.target.value)} value={mgr_id}>
                        <option value="">Select Manager</option>
                        {users.map((user, index) => {
                            return <option key={index} value={user._id}>
                                {user.firstName} {user.lastName}
                            </option>
                        })
                        }
                    </select>
                </div>

                <div className="col-8">
                    {/* <label for="Team">Team</label> */}

                    <select onChange={(e) => setTeam(e.target.value)} value={team_id}>
                        <option value="">Select Team</option>
                        {teams.map((team, index) => {
                            return <option key={index} value={team._id}>
                                {team.team_name}
                            </option>
                        })
                        }
                    </select>
                </div>

                <div className="col-6">
                    {/* <button type="button" onClick={(event) => {
                        handleCreateProjectPage(event, Name, Description, ProductOwner, Manager, Team)
                    }}>Create Project</button> */}
                    <button type="button" onClick={(event) => handleCreateProject(event, proj_name, proj_desc, prod_owner_id, mgr_id, team_id)}>
                        Create Project
                    </button>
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
export default CreateProjectPage; 