import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import CreateProjectPage from './CreateProjectPage';
import CreateTeamPage from './CreateTeamPage';
import ViewTeamPage from './ViewTeamPage';
import ViewProjectPage from './ViewProjectPage';
import Signup from './Signup';
import Login from './Login';
import Home from './Home';
import Team from './ViewTeamRoster.js'
import CreateTeamRoster from './CreateTeamRoster';
import UserStory from './UserStory'

import './App.css';

function App() {
  return (
    <BrowserRouter>
    <Routes>
        <Route path="/" element={<CreateProjectPage/>}></Route>
        <Route path="/CreateProjectPage" element= {<CreateProjectPage/>}></Route>
        <Route path="/" element={<CreateTeamPage/>}></Route>
        <Route path="/CreateTeamPage" element= {<CreateTeamPage/>}></Route>
        <Route path="/" element={<ViewTeamPage/>}></Route>
        <Route path="/ViewTeamPage" element= {<ViewTeamPage/>}></Route>
        <Route path="/" element={<ViewProjectPage/>}></Route>
        <Route path="/ViewProjectPage" element= {<ViewProjectPage/>}></Route>
        <Route path="/" element={<Signup/>}></Route>
        <Route path="/Signup" element= {<Signup/>}></Route>
        <Route path="/" element={<Login/>}></Route>
        <Route path="/Login" element= {<Login/>}></Route>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/Home" element= {<Home/>}></Route>
        <Route path="/" element={<Home/>}></Route>
        <Route path = "/team/:team_id" element={<Team/>}/>
        <Route path="/" element= {<CreateTeamRoster/>}></Route>
        <Route path = "/CreateTeamRoster" element={<CreateTeamRoster/>}/>
        <Route path="/" element= {<UserStory/>}></Route>
        <Route path = "/UserStory" element={<UserStory/>}/>
        </Routes>
</BrowserRouter>


  );
}

export default App;
