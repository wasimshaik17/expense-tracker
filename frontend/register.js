const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", async function(event) {

  event.preventDefault();

  const userData = {

    name: document.getElementById("name").value,

    email: document.getElementById("email").value,

    password: document.getElementById("password").value

  };

  try {

    const response = await fetch(

      "http://localhost:5001/api/auth/register",

      {

        method: "POST",

        headers: {

          "Content-Type": "application/json"

        },

        body: JSON.stringify(userData)

      }

    );

    const data = await response.json();

    alert(data.message);

    if (response.ok) {

      window.location.href = "login.html";

    }

  } catch (error) {

    console.log(error);

    alert("Registration Failed");

  }

});