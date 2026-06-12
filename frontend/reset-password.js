const resetForm = document.getElementById("resetForm");

const params = new URLSearchParams(

  window.location.search

);

const token = params.get("token");



resetForm.addEventListener("submit", async function(event) {

  event.preventDefault();

  const newPassword = document.getElementById(

    "newPassword"

  ).value;

  try {

    const response = await fetch(

      "http://localhost:5001/api/auth/reset-password",

      {

        method: "POST",

        headers: {

          "Content-Type": "application/json"

        },

        body: JSON.stringify({

          token,
          newPassword

        })

      }

    );

    const data = await response.json();

    alert(data.message);

    if (response.ok) {

      window.location.href = "login.html";

    }

  } catch (error) {

    console.log(error);

    alert("Reset Failed");

  }

});