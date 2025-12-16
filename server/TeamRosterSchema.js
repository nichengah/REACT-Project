const mongoose = require("mongoose");

const TeamRosterSchema = new mongoose.Schema({
    team_id : {type: mongoose.Schema.Types.ObjectId, ref:'Team'},
    user_id: [{type: mongoose.Schema.Types.ObjectId, ref:'User'}]
});

const Team = mongoose.model("TeamRoster", TeamRosterSchema);

module.exports = Team;