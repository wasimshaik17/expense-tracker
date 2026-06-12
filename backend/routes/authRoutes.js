const express = require("express");

const bcrypt = require("bcrypt");

const jwt = require("jsonwebtoken");

const nodemailer = require("nodemailer");

const router = express.Router();

const db = require("../config/db");



/* =========================
   REGISTER
========================= */

router.post("/register", async (req, res) => {

  const { name, email, password } = req.body;

  try {

    const hashedPassword = await bcrypt.hash(

      password,

      10

    );

    const sql = `
    
      INSERT INTO users
      (
        name,
        email,
        password
      )

      VALUES (?, ?, ?)
    
    `;

    db.query(

      sql,

      [name, email, hashedPassword],

      (error, result) => {

        if (error) {

          console.log(error);

          return res.status(500).json({

            message: "Registration Failed"

          });

        }

        res.status(201).json({

          message: "Registration Successful"

        });

      }

    );

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message: "Server Error"

    });

  }

});



/* =========================
   LOGIN
========================= */

router.post("/login", (req, res) => {

  const { email, password } = req.body;

  const sql = `
  
    SELECT * FROM users
    WHERE email = ?
  
  `;

  db.query(sql, [email], async (error, result) => {

    if (error) {

      console.log(error);

      return res.status(500).json({

        message: "Login Failed"

      });

    }

    if (result.length === 0) {

      return res.status(401).json({

        message: "Invalid Email"

      });

    }

    const user = result[0];

    const isPasswordCorrect = await bcrypt.compare(

      password,

      user.password

    );

    if (!isPasswordCorrect) {

      return res.status(401).json({

        message: "Invalid Password"

      });

    }

    const token = jwt.sign(

      {

        id: user.id,
        email: user.email

      },

      process.env.JWT_SECRET,

      {

        expiresIn: "1d"

      }

    );

    res.status(200).json({

      message: "Login Successful",

      token: token,

      user: {

        id: user.id,
        name: user.name,
        email: user.email

      }

    });

  });

});



/* =========================
   FORGOT PASSWORD
========================= */

router.post("/forgot-password", (req, res) => {

  const { email } = req.body;

  const sql = `
  
    SELECT * FROM users
    WHERE email = ?
  
  `;

  db.query(sql, [email], async (error, result) => {

    if (error) {

      console.log(error);

      return res.status(500).json({

        message: "Server Error"

      });

    }

    if (result.length === 0) {

      return res.status(404).json({

        message: "Email Not Found"

      });

    }

    const user = result[0];

    const resetToken = jwt.sign(

      {

        id: user.id,
        email: user.email

      },

      process.env.JWT_SECRET,

      {

        expiresIn: "15m"

      }

    );



    /* IMPORTANT FIXED URL */

    const resetLink = `
    
http://127.0.0.1:5500/frontend/reset-password.html?token=${resetToken}
    
    `;



    const transporter = nodemailer.createTransport({

      service: "gmail",

      auth: {

        user: process.env.EMAIL_USER,

        pass: process.env.EMAIL_PASS

      }

    });

    const mailOptions = {

      from: process.env.EMAIL_USER,

      to: email,

      subject: "Reset Password",

      html: `
      
        <h2>Reset Your Password</h2>

        <p>Click below link:</p>

        <a href="${resetLink}">
          Reset Password
        </a>
      
      `

    };

    transporter.sendMail(

      mailOptions,

      (error, info) => {

        if (error) {

          console.log(error);

          return res.status(500).json({

            message: "Email Send Failed"

          });

        }

        res.status(200).json({

          message: "Reset Link Sent To Email"

        });

      }

    );

  });

});



/* =========================
   RESET PASSWORD
========================= */

router.post("/reset-password", async (req, res) => {

  const { token, newPassword } = req.body;

  try {

    const decoded = jwt.verify(

      token,

      process.env.JWT_SECRET

    );

    const hashedPassword = await bcrypt.hash(

      newPassword,

      10

    );

    const sql = `
    
      UPDATE users

      SET password = ?

      WHERE id = ?
    
    `;

    db.query(

      sql,

      [

        hashedPassword,
        decoded.id

      ],

      (error, result) => {

        if (error) {

          console.log(error);

          return res.status(500).json({

            message: "Password Reset Failed"

          });

        }

        res.status(200).json({

          message: "Password Updated Successfully"

        });

      }

    );

  } catch (error) {

    console.log(error);

    res.status(400).json({

      message: "Invalid Or Expired Token"

    });

  }

});



module.exports = router;