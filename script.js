const educationURL =
  "https://cdn.freecodecamp.org/testable-projects-fcc/data/choropleth_map/for_user_education.json";
const countiesURL =
  "https://cdn.freecodecamp.org/testable-projects-fcc/data/choropleth_map/counties.json";

const container = d3.select("#map-container");
const svg = container.select("svg");
const tooltip = d3.select("#tooltip");

let width = parseInt(svg.style("width"));
let height = parseInt(width * 0.625); // maintain 16:10 ratio
svg.attr("height", height);

const path = d3.geoPath();

const colorScale = d3.scaleThreshold()
  .domain([10, 20, 30, 40, 50, 60])
  .range(d3.schemeBlues[7]); // can change to d3.schemeOranges[7] for warm/dark theme

Promise.all([d3.json(countiesURL), d3.json(educationURL)]).then(([us, education]) => {
  const educationMap = new Map(education.map(d => [d.fips, d]));
  const counties = topojson.feature(us, us.objects.counties).features;

  // Create a group for zoom/pan
  const g = svg.append("g");

  // Draw counties
  g.selectAll("path")
    .data(counties)
    .join("path")
    .attr("class", "county")
    .attr("data-fips", d => d.id)
    .attr("data-education", d => educationMap.get(d.id)?.bachelorsOrHigher || 0)
    .attr("fill", d => colorScale(educationMap.get(d.id)?.bachelorsOrHigher || 0))
    .attr("d", path)
    .on("mouseover", function (event, d) {
      const edu = educationMap.get(d.id);
      const tooltipWidth = 180;
      const tooltipHeight = 50;
      tooltip.transition().duration(200).style("opacity", 0.9);
      tooltip
        .html(
          `<strong>${edu.area_name}, ${edu.state}</strong><br/>
          Bachelor's or higher: ${edu.bachelorsOrHigher}%`
        )
        .attr("data-education", edu.bachelorsOrHigher);

      // Smart tooltip positioning
      let left = event.pageX + 10;
      let top = event.pageY - tooltipHeight - 10;
      if (left + tooltipWidth > window.innerWidth) left = event.pageX - tooltipWidth - 10;
      if (top < 0) top = event.pageY + 10;
      tooltip.style("left", left + "px").style("top", top + "px");
    })
    .on("mouseout", () => tooltip.transition().duration(500).style("opacity", 0));

  // Legend
  const legendWidth = 300;
  const legendHeight = 15;

  const legendThreshold = d3.scaleThreshold()
    .domain(colorScale.domain())
    .range(colorScale.range());

  const legendX = d3.scaleLinear()
    .domain([d3.min(colorScale.domain()), d3.max(colorScale.domain())])
    .range([0, legendWidth]);

  const legend = svg.append("g")
    .attr("id", "legend")
    .attr("transform", `translate(${width - legendWidth - 20}, ${height - 40})`);

  legend.selectAll("rect")
    .data(legendThreshold.range().map(color => {
      const d = legendThreshold.invertExtent(color);
      if (!d[0]) d[0] = legendX.domain()[0];
      if (!d[1]) d[1] = legendX.domain()[1];
      return d;
    }))
    .join("rect")
    .attr("x", d => legendX(d[0]))
    .attr("y", 0)
    .attr("width", d => legendX(d[1]) - legendX(d[0]))
    .attr("height", legendHeight)
    .attr("fill", d => colorScale(d[0]));

  const legendAxis = d3.axisBottom(legendX)
    .tickSize(legendHeight)
    .tickValues(colorScale.domain())
    .tickFormat(d => `${d}%`);

  legend.append("g")
    .attr("transform", `translate(0, ${legendHeight})`)
    .call(legendAxis)
    .select(".domain").remove();

  // Zoom & pan
  svg.call(d3.zoom()
    .scaleExtent([1, 8])
    .on("zoom", (event) => {
      g.attr("transform", event.transform);
    }));
});

// Responsive resize
window.addEventListener("resize", () => {
  width = parseInt(container.style("width"));
  height = parseInt(width * 0.625);
  svg.attr("width", width).attr("height", height);

  // Update path projection
  path.projection(d3.geoAlbersUsa().translate([width / 2, height / 2]));
  svg.selectAll("path").attr("d", path);

  // Move legend
  svg.select("#legend")
    .attr("transform", `translate(${width - 300 - 20}, ${height - 40})`);
});
