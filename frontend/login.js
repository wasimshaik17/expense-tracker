const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async function(event) {

  event.preventDefault();

  const loginData = {

    email: document.getElementById("email").value,

    password: document.getElementById("password").value

  };

  try {

    const response = await fetch(

      "http://localhost:5001/api/auth/login",

      {

        method: "POST",

        headers: {

          "Content-Type": "application/json"

        },

        body: JSON.stringify(loginData)

      }

    );

    const data = await response.json();

    console.log(data);

    alert(data.message);

    if (response.ok) {

      localStorage.setItem(

        "user",

        JSON.stringify(data.user)

      );

      localStorage.setItem(

        "token",

        data.token

      );

      window.location.href = "./dashboard.html";

    }

  } catch (error) {

    console.log(error);

    alert("Login Failed");

  }

});