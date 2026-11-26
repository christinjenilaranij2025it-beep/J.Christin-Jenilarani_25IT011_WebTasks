const userImage = document.getElementById("user-img");
const userName = document.getElementById("user-name");
const userEmail = document.getElementById("user-email");
const userPhone = document.getElementById("user-phone");
const userLocation = document.getElementById("user-location");
const newUserButton = document.getElementById("new-user-btn");
const statusText = document.getElementById("status");

async function getUser() {
  userName.textContent = "Loading...";
  statusText.textContent = "Getting a random user...";
  newUserButton.disabled = true;

  try {
    const response = await fetch("https://randomuser.me/api/");

    if (!response.ok) {
      throw new Error("Request failed");
    }

    const data = await response.json();
    const user = data.results[0];

    console.log(user); // View the API response in the browser console.
    showUser(user);
    statusText.textContent = "";
  } catch (error) {
    userName.textContent = "Could not load user. Try again.";
    userEmail.textContent = "";
    userPhone.textContent = "";
    userLocation.textContent = "";
    userImage.removeAttribute("src");
    statusText.textContent = "Please check your internet connection.";
  } finally {
    newUserButton.disabled = false;
  }
}

function showUser(user) {
  userImage.src = user.picture.large;
  userName.textContent = `${user.name.first} ${user.name.last}`;
  userEmail.textContent = `Email: ${user.email}`;
  userPhone.textContent = `Phone: ${user.phone}`;
  userLocation.textContent = `Location: ${user.location.city}, ${user.location.country}`;
}

newUserButton.addEventListener("click", getUser);

// Load a random user automatically when the page opens.
getUser();
