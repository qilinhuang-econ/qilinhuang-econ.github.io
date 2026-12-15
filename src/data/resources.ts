export const resources = [
  {
    title: 'R for GIS',
    items: [
      ['Analyzing US Census Data: Methods, Maps, and Models in R', 'https://walker-data.com/census-r/index.html', 'Download, map, and analyze Census data with tidycensus.'],
      ['R as GIS for Economists', 'https://tmieno2.github.io/R-as-GIS-for-Economists-Quarto/', 'Work with spatial data, from coordinate systems to raster and vector operations.'],
    ],
  },
  {
    title: 'Data',
    example: `library(tidycensus)

rent <- get_acs(
  geography = "county",
  state = "GA",
  variables = c(rent = "B25064_001"),
  year = 2023,
  survey = "acs5"
)
rent[c("NAME", "estimate", "moe")]`,
    items: [
      ['American Community Survey (ACS) · R API', 'https://walker-data.com/tidycensus/reference/get_acs.html', 'Access ACS data in R with tidycensus.'],
    ],
  },
  {
    title: 'Inspiration',
    items: [
      ['Scott Cunningham with Steve Berry', 'https://www.youtube.com/watch?v=2eOD8Aj7USg', 'Berry recalls loving science fiction as a child but having little interest in math.'],
      ['Interview with Shaoda Wang', 'https://www.youtube.com/watch?v=x-cuPAU5vok'],
    ],
  },
];
