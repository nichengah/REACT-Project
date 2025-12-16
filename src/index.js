import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import 'bootstrap/dist/css/bootstrap.css';

import { BrowserRouter, Route, createBrowserRouter, createRoutesFromElements, RouterProvider } from 'react-router-dom';
import Login from './Login';
import Signup from './Signup';
import CreateProjectPage from './CreateProjectPage'
import ViewProjectPage from './ViewProjectPage'
import CreateTeamPage from './CreateTeamPage'
import ViewTeamPage from './ViewTeamPage'
import Home from './Home.js'
import CreateTeamRoster from './CreateTeamRoster'
import UserStory from './UserStory'
import Team from './ViewTeamRoster.js'

const root = ReactDOM.createRoot(document.getElementById('root'));

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
    <Route path = "/" element = {<Login/>}/>
    <Route path = "/Login" element = {<Login/>}/>
    <Route path = "/Signup" element = {<Signup/>}/>
    <Route path = "/CreateProjectPage" element = {<CreateProjectPage/>}/>
    <Route path = "/ViewProjectPage" element = {<ViewProjectPage/>}/>
    <Route path = "/CreateTeamPage" element = {<CreateTeamPage/>}/>
    <Route path = "/ViewTeamPage" element = {<ViewTeamPage/>}/>
    <Route path = "/Home" element = {<Home/>}/>
    <Route path = "/team/:team_id" element={<Team/>}/>
    <Route path = "/CreateTeamRoster" element = {<CreateTeamRoster/>}/>
    <Route path = "/UserStory" element = {<UserStory/>}/>
    </>
  )
)
root.render(
  <React.StrictMode>
    <RouterProvider router = {router}>
    <App />
    </RouterProvider>
  </React.StrictMode>
);

reportWebVitals();

