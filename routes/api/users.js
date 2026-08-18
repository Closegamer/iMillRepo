const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const config = require('config');
const { check, validationResult } = require('express-validator/check');
const { createTokenPair } = require('../../utils/TokenHelpers');
const auth = require('../../middleware/auth');
const sendMail = require('../../utils/sendMail');

const User = require('../../models/User');
const Balance = require('../../models/Balance');

// @route    POST api/users
// @desc     Register user
// @access   Public
router.post(
  '/',
  [
    check('nick', 'Пожалуйста, введите Ваше имя в системе').isLength({
      min: 3
    }),
    check('email', 'Пожалуйста, введите корректый email').isEmail(),
    check('password', 'Пароль должен содержать не менее 6 символов').isLength({
      min: 6
    })
  ],
  async (req, res) => {
    const errors = validationResult(req).formatWith(
      ({ location, msg, param, value, nestedErrors }) => {
        return `${msg}`;
      }
    );
    if (!errors.isEmpty()) {
      return res
        .status(400)
        .json({ success: false, error: errors.array().join(', ') });
    }

    const { nick, email, password, role } = req.body;

    try {
      let user = await User.findOne({ email });
      if (user) {
        return res
          .status(400)
          .json({ success: false, error: 'User already exists' });
      }

      let role = 'gamer';
      let stuff = 'no';

      user = new User({
        nick,
        email,
        password,
        role,
        stuff
      });

      const balance = new Balance({
        user: user.id,
        value: 0
      });

      await balance.save();

      const salt = await bcrypt.genSalt(10);

      user.password = await bcrypt.hash(password, salt);
      user.balance = balance.id;

      if (!user.contribution) {
        user.contribution = 0;
      }

      await user.save();

      const payload = {
        user: {
          id: user.id,
          role: user.role
        }
      };

      const tokensData = await createTokenPair(payload, payload);

      // sendMail(
      //   'Pteat <***>',
      //   email,
      //   'Успешная регистрация',
      //   `Ваш пароль: <b>${password}</b>`
      // );

      res.json({ success: true, tokens: tokensData });
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server error');
    }
  }
);

// @route    GET api/users/balance
// @desc     Get User Balance
// @access   Public
router.get('/balance', auth, async (req, res) => {
  try {
    const balance = await Balance.findOne({ user: req.user.id });
    if (!balance) {
      res.json({
        success: false,
        error: 'Balance not found'
      });
    }
    res.json({
      success: true,
      balance
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route    POST api/users/balance
// @desc     POST User Balance
// @access   Public
router.post(
  '/balance',
  auth,
  [check('balance', 'Пожалуйста, введите сумму').isNumeric()],
  async (req, res) => {
    const errors = validationResult(req).formatWith(
      ({ location, msg, param, value, nestedErrors }) => {
        return `${msg}`;
      }
    );
    if (!errors.isEmpty()) {
      return res
        .status(400)
        .json({ success: false, error: errors.array().join(', ') });
    }

    const { balance } = req.body;

    const user = req.user;
    try {
      const currentBalance = await Balance.findOne({ user: user.id });

      await Balance.updateOne(
        { user: user.id },
        { value: currentBalance.value + balance }
      );

      const updated = await Balance.findOne({ user: user.id });

      res.json({ success: true, balance: updated });
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server error');
    }
  }
);

module.exports = router;
