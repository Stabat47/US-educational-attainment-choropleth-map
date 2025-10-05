# United States Educational Attainment Choropleth Map

## 💡 Overview
---
This project visualizes the percentage of adults aged 25 and older with a bachelor's degree or higher across the United States counties. It uses D3.js for dynamic, interactive data visualization and provides a zoomable and pannable map for responsive exploration.

---
## Screenshot
![scsht](./image.png)

---
## 🛠️ Technologies Used

- **HTML5** – Structure of the page  
- **CSS3** – Styling, tooltip, and responsive layout  
- **JavaScript (ES6)** – Logic and interactivity  
- **D3.js v7** – Data visualization and geographic mapping  
- **TopoJSON** – Efficient representation of US counties geometry  
---

## 💡 How It Works

- Fetches datasets from freeCodeCamp's CDN:
  - Counties TopoJSON
  - Education statistics JSON
- Uses D3 scales:
  - `scaleThreshold` for mapping education percentage → color
  - `geoPath` for mapping geographic data to SVG paths
- Draws counties as SVG paths and colors them based on education level
- Displays tooltips with county and state info on hover
- Adds a dynamic color legend
- Supports **zoom and pan** for small screens
---

## 🎨 Color Scale

Education percentages are represented using a sequential blue color palette:  

- Light → Dark  
- Lower education → Higher education  

## 🖼️ Features

- **Interactive map:** Hovering over a county shows a tooltip with exact data  
- **Zoom & Pan:** Explore the map on smaller screens without clipping  
- **Responsive design:** Adjusts to screen size while maintaining aspect ratio  
- **Legend:** Displays education percentage ranges  

---

## 📜 Data Sources

- **Counties TopoJSON:** [FCC dataset](https://cdn.freecodecamp.org/testable-projects-fcc/data/choropleth_map/counties.json)  
- **Education data:** [FCC dataset](https://cdn.freecodecamp.org/testable-projects-fcc/data/choropleth_map/for_user_education.json)  

---

## 📜 License

This project is open-source and available under the **MIT License**.  

---

## ✍️ Author

Built by **Landoh Clansy** as part of the freeCodeCamp Data Visualization Certification.
