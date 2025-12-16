import axios from 'axios'
import { React, useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Link } from "react-router-dom"


const ViewTeamRoster = () => {

    const { team_id } = useParams();
    const [team_members, setMembers] = useState([]);


    useEffect(() => {
        axios.get('http://localhost:9000/getTeamsMember', { params: { team_id } }).then((res) => {
            const member = res.data.flat();
            setMembers(member);
            // console.log(res.data)
        })
    }, [])

    return (
        <div>
            <div>
                <h3>Your Team Members:</h3>
                {team_members.map((member) => {
                    return <li><ul>{member.firstName}</ul></li>
                })}
            </div>

            <div>
                <Link to="/Home"> Back to HomePage</Link>
            </div>

        </div>

    );


}
export default ViewTeamRoster;


