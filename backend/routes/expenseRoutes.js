const express = require("express");

const router = express.Router();

const db = require("../config/db");

const verifyToken = require("../middleware/authMiddleware");



/* =========================
   ADD EXPENSE
========================= */

router.post("/add", verifyToken, (req, res) => {

  const {

    title,
    description,
    amount,
    category,
    expense_date,
    expense_time,
    user_id

  } = req.body;

  const sql = `
  
    INSERT INTO expenses
    (
      title,
      description,
      amount,
      category,
      expense_date,
      expense_time,
      user_id
    )

    VALUES (?, ?, ?, ?, ?, ?, ?)
  
  `;

  db.query(

    sql,

    [

      title,
      description,
      amount,
      category,
      expense_date,
      expense_time,
      user_id

    ],

    (error, result) => {

      if (error) {

        console.log(error);

        return res.status(500).json({

          message: "Expense Add Failed"

        });

      }

      res.status(201).json({

        message: "Expense Added Successfully"

      });

    }

  );

});



/* =========================
   GET ALL EXPENSES
========================= */

router.get("/all/:userId", verifyToken, (req, res) => {

  const userId = req.params.userId;

  const sql = `
  
    SELECT * FROM expenses
    WHERE user_id = ?
  
  `;

  db.query(sql, [userId], (error, result) => {

    if (error) {

      console.log(error);

      return res.status(500).json({

        message: "Failed to Fetch Expenses"

      });

    }

    res.status(200).json(result);

  });

});



/* =========================
   UPDATE EXPENSE
========================= */

router.put("/update/:id", verifyToken, (req, res) => {

  const expenseId = req.params.id;

  const {

    title,
    description,
    amount,
    category,
    expense_date,
    expense_time

  } = req.body;

  const sql = `
  
    UPDATE expenses

    SET

      title = ?,
      description = ?,
      amount = ?,
      category = ?,
      expense_date = ?,
      expense_time = ?

    WHERE id = ?
  
  `;

  db.query(

    sql,

    [

      title,
      description,
      amount,
      category,
      expense_date,
      expense_time,
      expenseId

    ],

    (error, result) => {

      if (error) {

        console.log(error);

        return res.status(500).json({

          message: "Update Failed"

        });

      }

      res.status(200).json({

        message: "Expense Updated Successfully"

      });

    }

  );

});



/* =========================
   DELETE EXPENSE
========================= */

router.delete("/delete/:id", verifyToken, (req, res) => {

  const expenseId = req.params.id;

  const sql = `
  
    DELETE FROM expenses
    WHERE id = ?
  
  `;

  db.query(sql, [expenseId], (error, result) => {

    if (error) {

      console.log(error);

      return res.status(500).json({

        message: "Delete Failed"

      });

    }

    res.status(200).json({

      message: "Expense Deleted Successfully"

    });

  });

});



module.exports = router;