========================================================
Material UI Tutorial #1 - Intro & Setup
========================================================

1) tutorial link:
https://youtu.be/0KEpWHtG10M?si=4hetxa0wg1INxmhV

git clone https://github.com/iamshaunjp/material-ui-tut.git

node -v
v14.21.3

2) cmd:
npm install
npm start
CTRL + C
npm install react-is@17.0.1

3) modify package.json
{
  "name": "material-ui-tut",
  "version": "0.1.0",
  "private": true,
  "dependencies": {
    "@testing-library/jest-dom": "^5.11.9",
    "@testing-library/react": "^11.2.5",
    "@testing-library/user-event": "^12.7.1",
    "react": "^17.0.1",
    "react-dom": "^17.0.1",
    "react-is": "^17.0.1",
    "react-router-dom": "^5.2.0",
    "react-scripts": "4.0.2",
    "web-vitals": "^1.1.0"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  },
  "eslintConfig": {
    "extends": [
      "react-app",
      "react-app/jest"
    ]
  },
  "browserslist": {
    "production": [
      ">0.2%",
      "not dead",
      "not op_mini all"
    ],
    "development": [
      "last 1 chrome version",
      "last 1 firefox version",
      "last 1 safari version"
    ]
  },
  "overrides": {
    "react-is": "^17.0.1"
  }
}

4) cmd
npm install @mui/material @emotion/react @emotion/styled
npm install react-scripts@latest
npm install react@latest react-dom@latest
npm install @mui/icons-material
npm install @mui/styles
npm install @mui/styled-engine-sc styled-components

5) modify src\index.js
import React from 'react';
import ReactDOM from 'react-dom/client'; //// <-- Note the '/client'
import './index.css';
import App from './App';

//// 1. Get the root element
const rootElement = document.getElementById('root');

//// 2. Create a root
const root = ReactDOM.createRoot(rootElement);

//// 3. Render your app
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
// reportWebVitals();

6) npm start

========================================================
Material UI Tutorial #2 - Typography
========================================================

variant specifies what it want to be, styled like what
component specifies what tag is going to be output to browser when use typography component
default typography using <p> if not specifies variant and component
color prop only accept theme colours like "primary"
align prop can align text
noWrap prop can truncate text, when text reaches the end of browser, replaced by ...

How to use Typography:
https://mui.com/material-ui/react-typography/

What props can pass and use:
https://mui.com/material-ui/api/typography/

material-ui-tut\src\pages\Create.jsx

========================================================
Material UI Tutorial #3 - Buttons
========================================================

Buttons, ButtonGroup, Container

How to use Buttons:
https://mui.com/material-ui/react-button/#contained-button

========================================================
Material UI Tutorial #4 - Icons
========================================================

to use icon need import it first

Search Material Icons:
https://mui.com/material-ui/material-icons/

========================================================
Material UI Tutorial #5 - makeStyles Hook (Custom CSS)
========================================================

makeStyles Hook is no longer available
but can use sx prop to apply custom styles

========================================================
Material UI Tutorial #6 - Custom Themes
========================================================

Search Default Theme:
https://mui.com/material-ui/customization/default-theme/

Search Palette
https://mui.com/material-ui/customization/palette/

Search Color
https://mui.com/material-ui/customization/color/

Google Fonts Quicksand (@import)
https://fonts.google.com/selection/embed

src\App.js
src\index.css

========================================================
Material UI Tutorial #7 - Text Fields
========================================================

