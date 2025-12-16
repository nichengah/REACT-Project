import axios from 'axios'
import { React, useState, useEffect } from 'react';
import { Link } from "react-router-dom"
import Select from 'react-select';


const UserStory = () => {

    const [selectedProject, setSelectedProject] = useState([])
    const [Project, setProject] = useState([]);
    const [description, setdescription] = useState('');
    const [Priority, setPriority] = useState(0);

    const handleUserStory = (event) => {
        event.preventDefault();
        axios.post('http://localhost:9000/CreateUserStory', { user_story: description, proj_id: selectedProject.value, priority: Number(Priority) })
            .then((res) => console.log(res.data))
            .catch((err) => alert('Error in User Story'))
    }

    useEffect(() => {
        axios.get('http://localhost:9000/getProjects').then((res) => {setProject(res.data)})

    },[])

    const ProjectOptions = Project.map((projects) => {
        return { label: projects.project_name, value: projects._id }
    })




    return (
        <div>
            <h1 style={{ textAlign: "center" }}> Create User Story</h1>
            <form className="row g-3">
                <div>
                    <label for="proj_name" className="me-3">Select a project: </label>
                    <Select
                        value={selectedProject}
                        onChange={setSelectedProject}
                        options={ProjectOptions}
                    />
                </div>

                <div className="col-8 d-flex align-items-center">
                    <label for="proj_desc" className="me-3">Description: </label>
                    <textarea
                        value={description}
                        onChange={(e) => setdescription(e.target.value)}
                        rows="4"
                        cols="50"
                    />
                </div>

                <div className="col-8 d-flex align-items-center">
                    <label for="proj_Priority" className="me-3">Priority : </label>
                    <input
                        type='number'
                        value={Priority}
                        onChange={(e) => setPriority(Number(e.target.value))}
                        placeholder='0'
                        min='0'
                    />
                </div>

                <div>
                    <button type="button" onClick={(event) => handleUserStory(event)}>
                        Create User Story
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
            </form>
        </div>

    );
};
export default UserStory; 