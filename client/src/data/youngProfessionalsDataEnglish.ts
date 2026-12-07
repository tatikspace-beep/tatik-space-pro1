import type { AgeGroupId } from "./youngProfessionalsCurriculum";

type DataActivityCopy = {
  title: string;
  goal: string;
  task: string;
};

export const DATA_ACTIVITY_EN: Record<AgeGroupId, readonly DataActivityCopy[]> =
  {
    "5-7": [
      {
        title: "Color Hunt",
        goal: "Group by color",
        task: "Collect 12 safe objects that are already available. Sort them by color and count how many are in each group.",
      },
      {
        title: "Shape and Size",
        goal: "Classify by two features",
        task: "Sort objects into large and small groups, then sort them by shape. Draw the categories and make one tally mark for each object.",
      },
      {
        title: "The Smallest Category",
        goal: "Compare and explain",
        task: "Compare the counts of apples, pears, and grapes in the table. Identify the category with the fewest items and explain how you know.",
      },
      {
        title: "Animal Survey",
        goal: "Collect responses",
        task: "Ask five family members which animal they prefer. Make one tally mark for each answer and count the totals.",
      },
      {
        title: "Counting Towers",
        goal: "Represent quantities",
        task: "Use the survey results to build one tower for each animal, with one block per vote. Compare the tower heights.",
      },
      {
        title: "More, Less, or Equal",
        goal: "Compare quantities",
        task: "Use the towers to find which animal got the most votes, which got the fewest, and whether any have the same number.",
      },
      {
        title: "Weather This Week",
        goal: "Observe change over time",
        task: "For five days, observe the sky at the same time. Draw a sun, cloud, or rain symbol, then count each kind.",
      },
      {
        title: "Snack Picture Graph",
        goal: "Represent a collection",
        task: "For five days, draw the kind of snack you chose. At the end, make one column for each kind of snack.",
      },
      {
        title: "One Symbol Means Two",
        goal: "Use a graph key",
        task: "Count a small collection of books or building blocks. Make a picture graph where one star stands for two objects, and add a key.",
      },
      {
        title: "Numbers Around Us",
        goal: "Recognize everyday data",
        task: "With an adult, count how many numbers appear on a clock, calendar, and thermometer. Compare the counts by object type and identify which shows the most.",
      },
      {
        title: "Feelings in a Jar",
        goal: "Represent a personal choice",
        task: "Choose one of three colors to show how you feel today. Draw one token for each choice and see which color appears most.",
      },
      {
        title: "Ask the Data",
        goal: "Answer with evidence",
        task: "Use your weather calendar to answer: were there more sunny days or cloudy days? Show the symbols you counted.",
      },
      {
        title: "Treasure Map",
        goal: "Use simple coordinates",
        task: "Draw a grid with letters along the columns and numbers along the rows. Hide a symbol at B2 and give someone the coordinates to find it.",
      },
      {
        title: "Character Survey",
        goal: "Plan a data collection",
        task: "Choose three made-up characters and ask eight people which one they prefer. Count answers with anonymous tally marks.",
      },
      {
        title: "Results Poster",
        goal: "Draw a graph",
        task: "Turn the character survey into a poster with a title, a key, and one column for each character.",
      },
      {
        title: "Tell What You Found",
        goal: "Explain a result",
        task: "Show your poster to an adult. Say which character got the most votes and how many answers you collected.",
      },
    ],
    "8-10": [
      {
        title: "A Well-Organized Table",
        goal: "Use rows, columns, and headers",
        task: "Create five rows of made-up animal data with columns for species, habitat, and number of legs. Add clear column headers.",
      },
      {
        title: "Check the Data",
        goal: "Find completeness and consistency issues",
        task: "Find a blank cell, an inconsistently written value, and a duplicate row in the table. Correct them and note each change.",
      },
      {
        title: "Sort by Category",
        goal: "Sort records",
        task: "Sort a made-up list of books by title, then by page count. Compare the first and last rows after each sort.",
      },
      {
        title: "Filter to Answer a Question",
        goal: "Use filters",
        task: "Use a small animal catalog to show only animals that live in water, then only animals with more than four legs.",
      },
      {
        title: "Sum and Average",
        goal: "Use basic formulas",
        task: "Enter five made-up daily reading times. Calculate their sum and average with spreadsheet formulas, then check by hand.",
      },
      {
        title: "Find the Highest and Lowest",
        goal: "Find minimum and maximum",
        task: "Make a table of made-up temperatures for one week. Use formulas to find the minimum and maximum and identify their days.",
      },
      {
        title: "Bar Chart",
        goal: "Visualize categories",
        task: "Make up favorite-sport counts for four sports. Create a bar chart with a title, category labels, and a number scale.",
      },
      {
        title: "A Trend Over Time",
        goal: "Visualize a time series",
        task: "Use made-up temperatures for seven days to create a line chart. Describe when the values rise or fall.",
      },
      {
        title: "The Legend Matters",
        goal: "Read a graph",
        task: "The table shows clarity ratings for bar, line, and pie charts. Compare the average ratings, then explain how a clear title and legend help readers interpret a chart.",
      },
      {
        title: "My Week in Numbers",
        goal: "Collect and tabulate data",
        task: "For five days, record a non-sensitive measure such as pages read. Enter only each day's total, without personal details.",
      },
      {
        title: "Question Before the Chart",
        goal: "Form a testable question",
        task: "Choose a question that can be answered with counts. Write which columns you need, then make a small fictional dataset.",
      },
      {
        title: "One Chart, One Answer",
        goal: "Answer with evidence",
        task: "Create a chart from your data and write one sentence answering your question with a value shown in the chart.",
      },
      {
        title: "Compare Two Groups",
        goal: "Make a fair comparison",
        task: "Use made-up data to compare two groups with the same number of values. Calculate their averages and say which is higher.",
      },
      {
        title: "What Is Missing?",
        goal: "Understand missing data",
        task: "Mark a missing value in a sample table. Do not replace it with zero; explain why a blank and zero are different.",
      },
      {
        title: "Project: Made-Up Preferences",
        goal: "Collect and visualize data",
        task: "Use made-up or anonymous, aggregated counts to create a table and two charts about class or family preferences. Report the total responses.",
      },
      {
        title: "A Mini Data Report",
        goal: "Communicate findings",
        task: "Make a one-page report with a question, a table or chart, two conclusions supported by numbers, and one thing the data cannot tell you.",
      },
    ],
    "11-13": [
      {
        title: "A CSV Is a Table",
        goal: "Import data",
        task: "Import a synthetic CSV about books, planets, and plants into a spreadsheet. Check its headers, delimiter, and value types.",
      },
      {
        title: "Clean Data Carefully",
        goal: "Handle missing values and duplicates",
        task: "Find blank cells, duplicate rows, and extra spaces in a synthetic table. Write down your correction rule before changing anything.",
      },
      {
        title: "Data Types",
        goal: "Work with numbers, dates, and text",
        task: "Find dates stored as text and numbers with units typed into their cells. Normalize the values and put units in the headers.",
      },
      {
        title: "Filter and Sort",
        goal: "Explore records",
        task: "Apply two filters to a made-up catalog and sort the results by a numeric column. Record how many rows remain after each step.",
      },
      {
        title: "Descriptive Statistics",
        goal: "Compare mean, median, and range",
        task: "Calculate the mean, median, minimum, and maximum of a synthetic list. Add a very large value and compare the mean with the median.",
      },
      {
        title: "Charts and Scales",
        goal: "Choose a visualization",
        task: "Make bar and line charts from the same synthetic data. Explain which is better for comparing categories and which shows change over time.",
      },
      {
        title: "Guided Pivot Table",
        goal: "Group categories",
        task: "Use synthetic book data to count records by genre and calculate average page counts. Make a pivot table and check it manually.",
      },
      {
        title: "Let the Question Guide the Analysis",
        goal: "Define a testable question",
        task: "The table contains average measurements for animals, weather, and books. Compare the categories by their averages and write a conclusion supported by the values.",
      },
      {
        title: "Sample or Population?",
        goal: "Reason about data collection",
        task: "Compare two small synthetic lists collected in different ways. Describe who might be left out and why neither sample represents everyone.",
      },
      {
        title: "Trends and Interpretation",
        goal: "Compare series without inferring causes",
        task: "Compare the averages of the increasing, decreasing, and stable series in the table. Describe the observed pattern and explain why it does not prove cause and effect.",
      },
      {
        title: "Check the Outlier",
        goal: "Investigate unusual values",
        task: "Find a value that differs greatly from the rest. Check whether it is a unit error, a valid measurement, or something to investigate.",
      },
      {
        title: "SQL: Select and Filter",
        goal: "Use SELECT and WHERE",
        task: "Use a local table of made-up books. Write SELECT queries to choose columns and WHERE filters for genre or page count.",
      },
      {
        title: "SQL: Group Rows",
        goal: "Use GROUP BY and COUNT",
        task: "Group synthetic records by category and count the rows in each group. Compare your SQL result with a pivot table.",
      },
      {
        title: "A Misleading Chart",
        goal: "Read charts critically",
        task: "Draw two charts of the same data with different scales. Explain how the impression changes and how to add context.",
      },
      {
        title: "Project: Explore a Dataset",
        goal: "Make an analysis reproducible",
        task: "Choose an age-appropriate public or synthetic CSV. Document its source, your question, cleaning steps, two charts, and three checkable findings.",
      },
      {
        title: "Project: Report and Limitations",
        goal: "Communicate evidence",
        task: "The dataset counts entries in a report's Observations, Interpretations, and Limitations sections. Find the section with the most entries, then write a short report separating observations from interpretations and stating one limitation.",
      },
    ],
    "14-17": [
      {
        title: "Inspect Data with Pandas",
        goal: "Check a DataFrame and its schema",
        task: "Load a synthetic CSV into Pandas. Check its shape, columns, data types, and first rows; compare its row count with the source.",
      },
      {
        title: "Missing Values",
        goal: "Measure and handle missing data",
        task: "Count nulls by column and compare row completeness. Choose and justify a strategy; do not automatically replace every missing value with zero.",
      },
      {
        title: "Duplicates and Keys",
        goal: "Check record integrity",
        task: "Define which columns identify a row. Find exact and possible duplicates, and verify them before removing any.",
      },
      {
        title: "Types, Dates, and Units",
        goal: "Normalize values",
        task: "The table counts examples of dates, numbers, and values with units. Identify the most frequent category, then normalize a sample while keeping its units explicit.",
      },
      {
        title: "Descriptive Exploration",
        goal: "Summarize statistics and distributions",
        task: "Calculate counts, mean, median, quartiles, and standard deviation. Plot the distribution and see how extreme values affect the mean.",
      },
      {
        title: "Explain Groupby",
        goal: "Aggregate data",
        task: "Group the synthetic observations by topic (books, planets, or plants) and calculate counts, means, and medians. Compare the result with a pivot table.",
      },
      {
        title: "Joins Without Surprises",
        goal: "Combine tables",
        task: "The table summarizes matched rows, unmatched rows, and duplicate keys after a join. Find the least frequent category, then compare inner and left joins on two synthetic tables.",
      },
      {
        title: "Choose a Chart for a Question",
        goal: "Select an appropriate visualization",
        task: "Choose a question and create a bar, line, or scatter plot. Add a title, units, source, and data note, then explain your choice.",
      },
      {
        title: "Investigate, Do Not Delete, Outliers",
        goal: "Assess unusual values",
        task: "Identify extreme values using a documented rule. Check units and source records, then compare results with and without those values.",
      },
      {
        title: "Trends and Interpretation",
        goal: "Compare series without inferring causes",
        task: "Compare the medians of the increasing, decreasing, and stable series in the table. Describe the observed pattern and explain why it does not prove cause and effect.",
      },
      {
        title: "SQL: Filters and Aggregations",
        goal: "Use SELECT, WHERE, and GROUP BY",
        task: "The table contains page counts for three book genres. Use SQLite to filter and sum pages by genre, then compare the largest total with the result in Pandas.",
      },
      {
        title: "SQL: Joins and Subqueries",
        goal: "Relate tables",
        task: "The table summarizes matched, missing, and duplicate keys. Find the least frequent category, then create two local synthetic tables and use SQL to check the join's cardinality.",
      },
      {
        title: "Sampling and Bias",
        goal: "Assess data collection quality",
        task: "Compare statistics from a random sample and a deliberately selected sample. Describe how the collection method could bias the analysis.",
      },
      {
        title: "A Focused Dashboard",
        goal: "Communicate with visuals",
        task: "The table counts views, clicks, and conversions. Identify the metric with the fewest events, then design a dashboard with these metrics, one filter, and two charts.",
      },
      {
        title: "Project: Data Pipeline",
        goal: "Make cleaning reproducible",
        task: "The summary separates imported, validated, and flagged records. Identify the stage with the fewest records, then design a reproducible CSV pipeline with validation, cleaning, and a quality report.",
      },
      {
        title: "Project: Report with Limitations",
        goal: "Tell a transparent data story",
        task: "The dataset counts entries in a report's Observations, Interpretations, and Limitations sections. Find the section with the most entries, then write a notebook that separates observations from interpretations and states one limitation.",
      },
    ],
  };
