import axios from 'axios'
import React, { useState } from 'react';
import { Link } from "react-router-dom"


const ViewProjectPage = () => {

    const [Project, setProject] = useState([]);

    const handleViewProjectPage = () => {
        axios.get('http://localhost:9000/getProjects')
            .then((res) => {
                if (res.data) {
                    setProject(res.data);
                    alert('View Project Successful')
                }
                else {
                    alert('Wrong Credentials')
                }
            })
            .catch((err) => alert('Error in View Project'))
    }

    return (
        <div>
            <h1 style={{ textAlign: "center" }}> View Project Page</h1>
            <form className="row g-3">
                <div >
                    <h3>
                        All Projects:
                    </h3>

                    <ol>
                        {
                            Project.map((projects, index) => (
                                <li key={index}>
                                    <p>Project Name: {projects.project_name}</p>
                                    <p>Project Description: {projects.description}</p>
                                    <p>Product Owner Name: {projects.owner_details?.firstName}{projects.owner_details?.lastName}</p>
                                    <p>Manager Name: {projects.manager_details?.firstName}{projects.manager_details?.lastName}</p>
                                    <p>Team Name: {projects.teams_details?.team_name}</p>
                                </li>))
                        }
                    </ol>
                </div>
                <div class="col-6">
                    <button type="button" onClick={handleViewProjectPage}> View Project Page</button>
                </div>
                <div>
                    <Link to="/CreateProjectPage"> Go to Create Project Page</Link>
                </div>

                <div>
                    <Link to="/CreateTeamPage">Go to Create Team Page</Link>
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
export default ViewProjectPage; 