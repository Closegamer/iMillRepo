const express = require('express');
const router = express.Router();
const config = require('config');

console.log('timer control is here');

// setInterval(() => {
//   console.log('tick-tack');
// }, 1000);

const AutoBetting = require('./models/AutoBetting');

allAutobettings = async () => {
  try {
    let autobettings = await AutoBetting.find();
    if (autobettings.length < 1) {
      return res.status(400).json({
        success: false,
        error: 'No autobettings in collection'
      });
    }

    console.log(autobettings);

    // res.json({ success: true, result: autobettings });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

allAutobettings();
