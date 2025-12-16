const express = require('express');
const cors = require('cors');
const app = express();
const Project = require('./ProjectSchema.js');
const Team = require('./TeamSchema');
const User = require('./UserSchema');
const TeamRoster = require('./TeamRosterSchema');
const UserStory = require('./UserStory');

app.use(cors())
app.use(express.json());
app.listen(9000, () => {
    console.log(`Server Started at ${9000}`);
})

const mongoose = require('mongoose');
const mongoString = "mongodb+srv://yuewenLi:lyw20030924@cluster0.24cc7.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0/Database"

mongoose.connect(mongoString)
const database = mongoose.connection

database.on('error', (error) => console.log(error))

database.once('connected', () => console.log('Databased Connected'))



app.post('/createProject', async (req, res) => {
    try {
        const project = new Project(req.body);
        project.save()
        console.log(`Project created! ${project}`)
        res.send(project)
    }
    catch (error) {
        res.status(500).send(error)
    }
})


app.post('/createTeam', async (req, res) => {
    console.log(`SERVER: CREATE Team REQ BODY: ${req.body.team_name} `)
    const un = req.body.team_name
    try {
        //Check if team already exists in database
        Team.exists({ team_name: un }).then(result => {
            if (Object.is(result, null)) {
                const user = new Team(req.body);
                user.save()
                console.log(`Team created! ${user}`)
                res.send(user)
            }
            else {
                console.log("Team already exists")
                res.status(500).send("Team already exists")
            }
        })
    }
    catch (error) {
        res.status(500).send(error)
    }
})


app.get('/getTeam', async (req, res) => {
    try {
        const Teamlist = await Team.find({}, { team_name: 1 })
        res.send(Teamlist)
    }
    catch (error) {
        res.status(500).send(error)
    }
})



app.post('/createUser', async (req, res) => {
    console.log(`SERVER: CREATE USER REQ BODY: ${req.body.username}`)
    const un = req.body.username
    try {
        //Check if username already exists in database
        User.exists({ username: un }).then(result => {
            if (Object.is(result, null)) {
                const user = new User(req.body);
                user.save()
                console.log(`User created! ${user}`)
                res.send(user)
            }
            else {
                console.log("Username already exists")
                res.status(500).send("Username already exists")
            }
        })
    }
    catch (error) {
        res.status(500).send(error)
    }
})

app.get('/getUsers', async (req, res) => {
    try {
        const userList = await User.find({}, { firstName: 1, lastName: 1 });
        res.send(userList)
    }
    catch (error) {
        res.status(500).send(error)
    }
})

app.get('/getUser', async (req, res) => {
    const username = req.query.username
    const password = req.query.password
    try {
        const user = await User.findOne({ username, password })
        res.send(user)
    }
    catch (error) {
        res.status(500).send(error)
    }
})


app.get('/getProjects', async (req, res) => {
    try {
        const projects = await Project.find()
        let responseDetails = []
        for (const project of projects) {
            const manager = await User.findById(project.mgr_id)
            const owner = await User.findById(project.prod_owner_id)
            const team = await Team.findById(project.team_id)
            responseDetails.push({
                _id: project._id,
                project_name: project.proj_name,
                description: project.proj_desc,
                manager_details: manager,
                owner_details: owner,
                teams_details: team
            })
        }
        res.send(responseDetails)
    }
    catch (error) {
        res.status(500).send(error)
    }
})

app.post('/CreateTeamRoster', async (req, res) => {

    try {
        const teamRoster = new TeamRoster(req.body);
        teamRoster.save()
        console.log(`Team Roster created! ${teamRoster}`)
        res.send(teamRoster)
    }
    catch (error) {
        res.status(500).send(error)
    }
})


app.get('/getTeams', async (req, res) => {
    try {
        const { user_id } = req.query;
        const teamRoster = await TeamRoster.find({ user_id }).populate('team_id');
        const teams = teamRoster.map(roster => roster.team_id);
        res.send(teams);
    } catch (error) {
        res.status(500).send(error);
    }
});

app.get('/getTeamsMember', async (req, res) => {
    try {
        const { team_id } = req.query;
        const teamRoster = await TeamRoster.find({ team_id }).populate('user_id');
        const members = teamRoster.map(user => user.user_id);
        res.send(members);
    } catch (error) {
        res.status(500).send(error);
    }

})

app.get('/getProject', async (req, res) => {
    try {
        const { user_id } = req.query;
        const teamRoster = await TeamRoster.find({ user_id }).populate('team_id');
        const teams = teamRoster.map(roster => roster.team_id);
        const projects = await Project.find({ team_id :{ $in: teams} });
        res.send(projects)
    }
    catch (error) {
        res.status(500).send(error)
    }
})



app.post('/CreateUserStory', async (req, res) => {
    try {
        const user_story = new UserStory(req.body);
        user_story.save()
        console.log(`User Story created! ${user_story}`)
        res.send(user_story)
    }
    catch (error) {
        res.status(500).send(error)
    }
})


app.get('/getUserStories', async (req, res) => {
    try {  
        const { user_id } = req.query;
        const teamRoster = await TeamRoster.find({ user_id });
        const teams = teamRoster.map(roster => roster.team_id);
        const projects = await Project.find({ team_id :{ $in: teams} });
        const projectsId = projects.map(project => project._id);
        const stories = await UserStory.find({proj_id:{ $in: projectsId}});
        res.send(stories)
    }
    catch (error) {
        res.status(500).send(error)
    }

})