const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const config = require('config');
const { check, validationResult } = require('express-validator/check');
const { createTokenPair } = require('../../utils/TokenHelpers');
const sendMail = require('../../utils/sendMail');

const User = require('../../models/User');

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

    const { nick, email, password } = req.body;
    console.log(req.body);
    try {
      let user = await User.findOne({ email });
      if (user) {
        return res
          .status(400)
          .json({ success: false, error: 'User already exists' });
      }

      let balance = 0;

      user = new User({
        nick,
        email,
        password,
        balance
      });

      const salt = await bcrypt.genSalt(10);

      user.password = await bcrypt.hash(password, salt);

      await user.save();

      const payload = {
        user: {
          id: user.id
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

module.exports = router;
