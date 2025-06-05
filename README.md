# TARONJSX

## B112 Front-End Development SoSe2025

### Member
-  Leon Paul Volbracht, 567170
-  Tarik Selcuk Balci, 582157

## Description
TARONJSX is an web application that helps users identify suitable locations in Berlin for installing solar panels. The app aims to promote renewable energy use by visualizing optimal rooftops and open spaces based on solar potential and accessibility.

## How to
1. `cd ./backend` read README(backend) start backend server.
2. `cd ./frontend` read README(frontend) start frontend server.

## TODO
- select an login functionality, either with roles or owners.
- use useEffect after fetching locations and rendering it. refresh it every 120 sec.

- [ ] - Create Routes: Add a navigation functionality to your app:

    - a. /login: a login screen
    - b. /locations: a list of locations,
    - c. /locations/:id: location’s details screen
    - d. /locations/edit/:id: “edit location’s details” screen
    - e. /locations/add: “add new location” screen
    - f. /about: an actual “About”- or “Imprint”-screen
    - g. /error: an “Error” screen to handle errors; it needs to display if something goes wrong like backendfails, user entered wrong  path, etc.



- [ ] - **Login-screen** must display header name + app logo, a footer with a working About/Imprint-lin and a link to privay info. It must display two required input fields (username + password) and a login button. If user enters invalid (username, password) the app should inform the user and contine to display the Login-screen. If it is right then go to -> **LocationsList-screen**.

- [ ] - **LocationsList-screen:** displays the list of loc. with header and footer, a personalized welcome message, a logout button and depending on the role a add location-button. The locations should be clickable, clicking on it opens the  **locationDetail-screen**.

- [ ] - **LocationDetail-screen:** displays all properties of a location on a separate screen. The screen must give the user a option to go back to **LocationsList-screen**, depending on the role edit or delete the location. If there is an edit button, clicking on it opens **UpdateeLocationDetail-screen**.

- [ ] - **UpdateLocationDetail-screen:** you can edit a location and save the changes in the backend in this screen. Editing a location must occur on a separate screen. After a successfull update, it goes to **LocationDetail-screen**. It should have a option that does not change the locations and goes back to **LocationDetail-screen**.

- [ ] - **CreateNewLocation-screen:** should have a functionality that creates a new location with or without an image, saves it to the backend. Creating a new locations must occur on a separate screen. After a successful save, display the **LocationDetail-screen**. It should have a option that cancels the action and goes back to **LocationList-screen**.

- [ ] - **Delete Location functionality:** Deletes a location, after success displays the **LocationsList-screen.**
