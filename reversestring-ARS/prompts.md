Prompt 1
Tool: Claude (Chat app)
Take the role of a expert web developer to generate a simple string reversing web app
# Project: Revert string web app

## Tech Stack
- html
- Vainilla JS
- Inline CSS only (no aditional CSS files)

# Goals

- The user of the app should be able to access the site without login, by clicking the html file and the file should open the app
- Given the user double clicks on the index.html file, the app should open and show a text input and a button
- The user should be able to type a string on the text input and click the button to reverse the string
- The reversed string should be shown on the screen after the user clicks the button
- Out of scope: the app should not reverse the string as the user types, the app should only reverse the string when the user clicks the button
- given the user clicks the button without typing anything, the app should show an error message on the screen, saying "Please enter a string to reverse"
- given the user clicks the button with a string on the input, the app should reverse the string and show it on the screen, and clear the input field after showing the reversed string, for example, if the user types "Hello World" and clicks the button, the app should show "dlroW olleH" on the screen and clear the input field


# thechnical context

- The app should only include 2 files, index.html and 1 script.js
- The base of the html file is:
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Reverse String</title>    
</head>
<body>
<script src="script.js"></script>
</body>
</html>

- the JS should live on the script.js, living on the same folder as the .html file
- use the attached image as a reference for the design of the app, but you can make it better if you want, the image is just a reference, not a requirement

# Deliverables
- code to copy and paste on the index.html file
- code to copy and paste on the script.js file