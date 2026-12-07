import type { AgeGroupId } from "./youngProfessionalsCurriculum";

export type MoveCommand = "up" | "right" | "down" | "left";
export type CodingLevel = 1 | 2 | 3;
export type CodingChallenge = {
  size: number;
  start: { x: number; y: number };
  goal: { x: number; y: number };
  walls: Array<{ x: number; y: number }>;
  checkpoints: Array<{ x: number; y: number }>;
  level: CodingLevel;
  theme: "robot" | "lava";
};

export type CodingRunResult = {
  success: boolean;
  position: { x: number; y: number };
  message:
    | "reached-goal"
    | "wrong-destination"
    | "missing-checkpoint"
    | "hit-wall"
    | "left-grid"
    | "empty-program";
  step?: number;
  checkpointsVisited: number;
  checkpointsTotal: number;
};

export type StoryLevel = 1 | 2 | 3;
export type StoryAction = { id: string; emoji: string; it: string; en: string };
export type StoryChallenge = {
  actions: StoryAction[];
  solution: string[];
  hintIt: string;
  hintEn: string;
};

export type YoungExplorersGameType =
  | "robot-route"
  | "lava"
  | "story"
  | "movement"
  | "dance"
  | "race"
  | "appearance"
  | "stars"
  | "space-meeting"
  | "message"
  | "two-scenes"
  | "voice"
  | "fish-loop"
  | "maze"
  | "catch-star"
  | "project";

export type AgeAppropriateCodingMission = {
  language: "Scratch" | "Python";
  steps: [string, string, string];
};

export type DataMetric = "count" | "total" | "average" | "median";
export type DataDirection = "highest" | "lowest";
export type DataRecord = {
  item: string;
  category: string;
  value: number | null;
};
export type DataQuestion = {
  metric: DataMetric;
  direction: DataDirection;
  answer: string;
};
export type DataMission = {
  id: number;
  metric: DataMetric;
  direction: DataDirection;
};
export type DataChallenge = {
  mission: DataMission;
  records: DataRecord[];
  categories: string[];
  questions: DataQuestion[];
};

function exerciseNumber(exerciseId: string) {
  return Number(exerciseId.match(/-(\d+)$/)?.[1]) || 1;
}

const youngExplorersGames: Record<number, YoungExplorersGameType> = {
  1: "robot-route",
  2: "lava",
  3: "story",
  4: "movement",
  5: "dance",
  6: "race",
  7: "appearance",
  8: "stars",
  9: "space-meeting",
  10: "message",
  11: "two-scenes",
  12: "voice",
  13: "fish-loop",
  14: "maze",
  15: "catch-star",
  16: "project",
};

export function getYoungExplorersGameType(
  exerciseId: string
): YoungExplorersGameType | null {
  const match = exerciseId.match(/^5-7:coding-(\d{2})$/);
  return match ? (youngExplorersGames[Number(match[1])] ?? null) : null;
}

const codingMissions: Record<
  Exclude<AgeGroupId, "5-7">,
  Array<[string, string, string]>
> = {
  "8-10": [
    ["when green flag clicked", "go to x: 0 y: 0", "go to x: 220 y: 160"],
    [
      "when green flag clicked",
      "repeat 10 times",
      "next costume; wait 0.1 seconds",
    ],
    [
      "when right arrow key pressed",
      "change x by 10",
      "if x > 220, set x to 220",
    ],
    [
      "when green flag clicked",
      "forever",
      "if touching wall color, go to start",
    ],
    [
      "when this sprite clicked",
      "change color effect by 25",
      "clear graphic effects",
    ],
    [
      "ask “Which animal?” and wait",
      "set animal to answer",
      "say join “I like ” and animal",
    ],
    [
      "when green flag clicked; set points to 0",
      "if touching apple",
      "change points by 1",
    ],
    [
      "when green flag clicked; set timer to 30",
      "repeat until timer = 0",
      "stop game and show score",
    ],
    [
      "forever; create clone of star",
      "when clone starts, go to random position",
      "if touching edge, delete this clone",
    ],
    [
      "ask quiz question and wait",
      "if answer is correct, change score by 1",
      "broadcast next question",
    ],
    [
      "when touching goal, broadcast reached",
      "when I receive reached",
      "say “You did it!”",
    ],
    [
      "when green flag clicked, play start sound",
      "when movement starts, move sprite",
      "when goal is reached, play finish sound",
    ],
    [
      "when green flag clicked, set level to 1",
      "when exit is reached, change level to 2",
      "switch scene and reset player position",
    ],
    [
      "set score to 0 at start",
      "touch one apple and observe score",
      "remove the duplicate +1 block",
    ],
    [
      "when arrow key pressed, move player",
      "when touching item, hide item and add 1 point",
      "if score = 5, stop game",
    ],
    [
      "ask tester to try the game",
      "record one observed problem",
      "change one block and test again",
    ],
  ],
  "11-13": [
    [
      "raw = input('Number: ')",
      "try:\n    number = int(raw)\nexcept ValueError:\n    print('Enter a valid integer')",
      "else:\n    print(number * 2, number * 3)",
    ],
    [
      "def km_to_m(km): return km * 1000",
      "def min_to_s(minutes): return minutes * 60",
      "assert km_to_m(2) == 2000 and min_to_s(3) == 180",
    ],
    [
      "def draw_polygon(sides):\n    angle = 360 / sides",
      "    for _ in range(sides):\n        turtle.forward(60)\n        turtle.right(angle)",
      "for sides in (3, 4, 6):\n    draw_polygon(sides)",
    ],
    [
      "items = ['map', 'pen', 'snack']",
      "items.append('water'); items.pop(1)",
      "print(items[0], items[-1])",
    ],
    [
      "secret = random.randint(1, 20)\nattempts = 0\nguess = None",
      "while guess != secret and attempts < 5:\n    guess = int(input('Guess: '))\n    attempts += 1",
      "if guess != secret:\n    print('The number was', secret)\nelse:\n    print('You guessed it!')",
    ],
    [
      "moves = ['rock', 'paper', 'scissors']\nplayer = input('Your move: ')",
      "computer = random.choice(moves)\nprint('Computer chose', computer)",
      "winner = decide_winner(player, computer)\nprint(winner)",
    ],
    [
      "def summarize(values):",
      "if not values: return None",
      "return min(values), max(values), sum(values) / len(values)",
    ],
    [
      "scores = {'Comets': 4, 'Owls': 7}",
      "scores['Comets'] += 3",
      "print(max(scores, key=scores.get))",
    ],
    [
      "def find_item(items, target):\n    for index, item in enumerate(items):",
      "        if item == target:\n            return index",
      "    return None",
    ],
    [
      "for index in range(len(values) - 1):\n    if values[index] > values[index + 1]:",
      "        values[index], values[index + 1] = values[index + 1], values[index]",
      "print(values)",
    ],
    [
      "with open('books.csv', newline='') as file:",
      "    for row in csv.DictReader(file):\n        title = row['title']",
      "        print(title, row['pages'])",
    ],
    [
      "quiz = [{'question': '2 + 2?', 'answer': '4'}]\nscore = 0",
      "for item in quiz:\n    answer = input(item['question'] + ' ')",
      "    if answer == item['answer']:\n        score += 1\nprint(score)",
    ],
    [
      "assert average([2, 4]) == 3",
      "assert average([]) is None",
      "fix the boundary case and rerun tests",
    ],
    [
      "words = text.lower().split()",
      "words = [word.strip('.,!?') for word in words]",
      "counts = {word: words.count(word) for word in set(words)}",
    ],
    [
      "scene = 'forest'\ninventory = []",
      "choice = choose_next_scene(scene)\nscene = choice.next_scene",
      "ending = choose_ending(scene, inventory)\nprint(ending)",
    ],
    [
      "def show_scene(scene):\n    print(scene)",
      "def update_inventory(inventory, item):\n    inventory.append(item)",
      "run_tests()\nprint('Explain one design choice')",
    ],
  ],
  "14-17": [
    [
      "def convert(value, factor):",
      "    numeric = float(value)\n    if numeric < 0:\n        raise ValueError('out of range')",
      "    return numeric * factor",
    ],
    [
      "def mean(values):",
      "    if not values:\n        raise ValueError('empty input')\n    return sum(values) / len(values)",
      "assert mean([2, 4]) == 3",
    ],
    [
      "counts = {}",
      "for item in records:\n    counts[item] = counts.get(item, 0) + 1",
      "print('Compare lookup steps for list and dict')",
    ],
    [
      "def parse_line(line):\n    parts = line.strip().split(',', maxsplit=2)",
      "    if len(parts) != 3:\n        raise ValueError('incomplete row')",
      "    return validate_fields(parts)",
    ],
    [
      "linear_checks = search_linear(values, target)",
      "binary_checks = search_binary(sorted(values), target)",
      "print(linear_checks, binary_checks)  # compare absent and duplicate values",
    ],
    [
      "with open(source, newline='') as file:\n    rows = csv.DictReader(file)",
      "validate_headers(rows.fieldnames)\nsummary = summarize(rows)",
      "write_summary(output_path, summary)",
    ],
    [
      "try:\n    rows = read_csv(path)",
      "except FileNotFoundError as error:\n    logger.warning(error)",
      "except ValueError:\n    report_invalid_format()",
    ],
    [
      "from app.logic import summarize",
      "def main(): run_cli()",
      "if __name__ == '__main__': main()",
    ],
    [
      "class Book:\n    def __init__(self, title):\n        self.title, self.available = title, True",
      "class Catalog:\n    def borrow(self, book):\n        if book.available:\n            book.available = False\n            return True\n        return False",
      "assert Catalog().borrow(Book('Sample')) is True",
    ],
    [
      "def normalize(value): return value.strip().lower()",
      "assert normalize(' A ') == 'a'",
      "test empty and malformed inputs with pytest",
    ],
    [
      "response = requests.get(url, timeout=5)",
      "response.raise_for_status(); data = response.json()",
      "validate_schema(data); print(allowed_fields(data))",
    ],
    [
      "response = client.get(url, timeout=5)",
      "if response.status_code != 200: handle_status(response)",
      "validate_payload(response.json())",
    ],
    [
      "query = 'SELECT title FROM books WHERE pages > ?'",
      "rows = connection.execute(query, (minimum_pages,))",
      "assert [row[0] for row in rows] == expected",
    ],
    [
      "parser = argparse.ArgumentParser()",
      "parser.add_argument('csv_path'); parser.add_argument('--column', required=True)",
      "args = parser.parse_args(); raise SystemExit(run(args))",
    ],
    [
      "raw = load_csv(input_path); validate(raw)",
      "clean = transform(raw); report = summarize(clean)",
      "save_outputs(report, chart_path)",
    ],
    [
      "# Document setup and data source",
      "run_tests_for_edge_cases()\nrun_demo_from_clean_state()",
      "print('Record one design decision and known limitation')",
    ],
  ],
};

export function getAgeAppropriateCodingMission(
  ageGroup: AgeGroupId,
  exerciseId: string
): AgeAppropriateCodingMission | null {
  if (ageGroup === "5-7") return null;
  const match = exerciseId.match(new RegExp(`^${ageGroup}:coding-(\\d{2})$`));
  const exerciseNumber = match ? Number(match[1]) : 0;
  const steps = codingMissions[ageGroup][exerciseNumber - 1];
  if (!steps) return null;
  return {
    language: ageGroup === "8-10" ? "Scratch" : "Python",
    steps,
  };
}

const storyChallenges: Record<StoryLevel, StoryChallenge> = {
  1: {
    actions: [
      {
        id: "explore",
        emoji: "🌳",
        it: "Esplora il bosco",
        en: "Explore the forest",
      },
      {
        id: "wake",
        emoji: "🌞",
        it: "Il personaggio si sveglia",
        en: "The character wakes up",
      },
      { id: "path", emoji: "🧭", it: "Trova il sentiero", en: "Find the path" },
    ],
    solution: ["wake", "path", "explore"],
    hintIt:
      "Prima il personaggio si sveglia, poi trova il sentiero e infine esplora.",
    hintEn:
      "First the character wakes up, then finds the path, and finally explores.",
  },
  2: {
    actions: [
      {
        id: "greet",
        emoji: "👋",
        it: "Saluta l'amico",
        en: "Greet the friend",
      },
      { id: "open", emoji: "🚪", it: "Apre la porta", en: "Open the door" },
      {
        id: "enter",
        emoji: "🏠",
        it: "Entra nella stanza",
        en: "Enter the room",
      },
    ],
    solution: ["open", "enter", "greet"],
    hintIt: "La porta si apre prima di entrare; il saluto viene dopo.",
    hintEn: "The door opens before entering; the greeting comes afterward.",
  },
  3: {
    actions: [
      {
        id: "flag",
        emoji: "🚩",
        it: "Pianta la bandiera",
        en: "Plant the flag",
      },
      {
        id: "rocket",
        emoji: "🚀",
        it: "Sale sul razzo",
        en: "Board the rocket",
      },
      {
        id: "moon",
        emoji: "🌙",
        it: "Raggiunge la luna",
        en: "Reach the moon",
      },
    ],
    solution: ["rocket", "moon", "flag"],
    hintIt:
      "Prima si parte con il razzo, poi si raggiunge la luna e alla fine si pianta la bandiera.",
    hintEn:
      "First take off in the rocket, then reach the moon, and plant the flag at the end.",
  },
};

export function createStoryChallenge(level: StoryLevel): StoryChallenge {
  return storyChallenges[level];
}

export function isStorySequenceCorrect(
  challenge: StoryChallenge,
  sequence: string[]
) {
  return (
    sequence.length === challenge.solution.length &&
    sequence.every((action, index) => action === challenge.solution[index])
  );
}

export function createCodingChallenge(
  ageGroup: AgeGroupId,
  exerciseId: string,
  level: CodingLevel = 1
): CodingChallenge {
  const sizeByAge: Record<AgeGroupId, number> = {
    "5-7": 3,
    "8-10": 4,
    "11-13": 5,
    "14-17": 6,
  };
  const isLava = ageGroup === "5-7" && exerciseNumber(exerciseId) === 2;
  const size = isLava ? 4 : sizeByAge[ageGroup];
  const candidates: Array<{ x: number; y: number }> = [];
  for (let y = 1; y < size - 1; y += 1) {
    for (let x = 1; x < size - 1; x += 1) candidates.push({ x, y });
  }
  const offset =
    (exerciseNumber(exerciseId) + level - 2) % Math.max(candidates.length, 1);
  const walls = isLava
    ? [
        { x: 1, y: 1 },
        { x: 2, y: 1 },
        { x: 1, y: 2 },
        { x: 2, y: 2 },
      ]
    : candidates.length
      ? [candidates[offset]]
      : [];
  if (!isLava && candidates.length > 2)
    walls.push(candidates[(offset + 2) % candidates.length]);
  const checkpoints = isLava
    ? level === 1
      ? []
      : level === 2
        ? [{ x: size - 1, y: size - 1 }]
        : [
            { x: 0, y: 0 },
            { x: size - 1, y: size - 1 },
          ]
    : level === 1
      ? []
      : level === 2
        ? [{ x: 0, y: size - 1 }]
        : [
            { x: size - 1, y: 0 },
            { x: 0, y: size - 1 },
          ];
  return {
    size,
    start: isLava ? { x: 0, y: size - 1 } : { x: 0, y: 0 },
    goal: isLava ? { x: size - 1, y: 0 } : { x: size - 1, y: size - 1 },
    walls,
    checkpoints,
    level,
    theme: isLava ? "lava" : "robot",
  };
}

const deltaByCommand: Record<MoveCommand, { x: number; y: number }> = {
  up: { x: 0, y: -1 },
  right: { x: 1, y: 0 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
};

export function runCodingProgram(
  challenge: CodingChallenge,
  commands: MoveCommand[]
): CodingRunResult {
  if (commands.length === 0) {
    return {
      success: false,
      position: challenge.start,
      message: "empty-program",
      checkpointsVisited: 0,
      checkpointsTotal: challenge.checkpoints.length,
    };
  }

  let position = challenge.start;
  let checkpointsVisited = 0;
  for (const [index, command] of commands.entries()) {
    const delta = deltaByCommand[command];
    const next = { x: position.x + delta.x, y: position.y + delta.y };
    if (
      next.x < 0 ||
      next.y < 0 ||
      next.x >= challenge.size ||
      next.y >= challenge.size
    ) {
      return {
        success: false,
        position,
        message: "left-grid",
        step: index + 1,
        checkpointsVisited,
        checkpointsTotal: challenge.checkpoints.length,
      };
    }
    if (challenge.walls.some(wall => wall.x === next.x && wall.y === next.y)) {
      return {
        success: false,
        position,
        message: "hit-wall",
        step: index + 1,
        checkpointsVisited,
        checkpointsTotal: challenge.checkpoints.length,
      };
    }
    position = next;
    const nextCheckpoint = challenge.checkpoints[checkpointsVisited];
    if (nextCheckpoint?.x === position.x && nextCheckpoint.y === position.y)
      checkpointsVisited += 1;
  }

  const atGoal =
    position.x === challenge.goal.x && position.y === challenge.goal.y;
  const missingCheckpoint =
    atGoal && checkpointsVisited < challenge.checkpoints.length;
  const success = atGoal && !missingCheckpoint;
  return {
    success,
    position,
    message: success
      ? "reached-goal"
      : missingCheckpoint
        ? "missing-checkpoint"
        : "wrong-destination",
    checkpointsVisited,
    checkpointsTotal: challenge.checkpoints.length,
  };
}

type DataScenario = {
  categories: string[];
  values: (number | null)[][];
  metric: DataMetric;
  direction: DataDirection;
};

function tally(
  categories: string[],
  counts: number[],
  direction: DataDirection = "highest"
): DataScenario {
  return {
    categories,
    values: counts.map(count => Array.from({ length: count }, () => 1)),
    metric: "count",
    direction,
  };
}

function totals(
  categories: string[],
  values: number[],
  direction: DataDirection = "highest"
): DataScenario {
  return {
    categories,
    values: values.map(value => [value]),
    metric: "total",
    direction,
  };
}

function measurements(
  categories: string[],
  values: (number | null)[][],
  metric: DataMetric,
  direction: DataDirection = "highest"
): DataScenario {
  return { categories, values, metric, direction };
}

const dataScenarios: Record<AgeGroupId, DataScenario[]> = {
  "5-7": [
    tally(["Red", "Yellow", "Blue"], [5, 4, 3]),
    tally(
      [
        "Small blue circles",
        "Large blue circles",
        "Small red triangles",
        "Large red triangles",
      ],
      [4, 3, 2, 1]
    ),
    tally(["Apples", "Pears", "Grapes"], [3, 2, 1], "lowest"),
    tally(["Cats", "Dogs", "Rabbits"], [3, 1, 1]),
    totals(["Cats", "Dogs", "Rabbits"], [3, 1, 1]),
    tally(["Cats", "Dogs", "Rabbits"], [3, 1, 1]),
    tally(["Sunny", "Cloudy", "Rainy"], [3, 1, 1]),
    tally(["Apple", "Sandwich", "Banana"], [3, 1, 1]),
    totals(["Books", "Building blocks", "Puzzles"], [5, 4, 2]),
    tally(["Clock", "Calendar", "Thermometer"], [3, 2, 1]),
    tally(["Red", "Yellow", "Blue"], [3, 1, 1]),
    tally(["Sunny", "Cloudy", "Rainy"], [3, 1, 1]),
    totals(["A1", "B2", "C3"], [0, 1, 0]),
    tally(["Rocket", "Dragon", "Wizard"], [4, 3, 1]),
    totals(["Rocket", "Dragon", "Wizard"], [4, 3, 1]),
    totals(["Rocket", "Dragon", "Wizard"], [4, 3, 1]),
  ],
  "8-10": [
    measurements(
      ["Water habitat", "Forest habitat", "Desert habitat"],
      [[0, 2], [4, 2], [4]],
      "average"
    ),
    measurements(
      ["Missing value", "Inconsistent value", "Duplicate row"],
      [[null], [1], [1, 1]],
      "count"
    ),
    measurements(
      ["Atlas", "Fiction book", "Science book"],
      [[80, 120], [150, 180], [90]],
      "total"
    ),
    measurements(
      ["Water habitat", "Forest habitat", "Desert habitat"],
      [[0, 2], [4, 2], [4]],
      "average"
    ),
    measurements(
      ["Book A", "Book B", "Book C"],
      [[12, 18], [15, 20], [28]],
      "total"
    ),
    measurements(
      ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Day 7"],
      [[12], [14], [18], [19], [21], [22], [20]],
      "total"
    ),
    tally(["Soccer", "Basketball", "Swimming", "Baseball"], [5, 4, 3, 2]),
    measurements(
      ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Day 7"],
      [[14], [15], [17], [18], [16], [19], [21]],
      "average"
    ),
    measurements(
      ["Bar chart", "Line chart", "Pie chart"],
      [
        [4, 5],
        [8, 9],
        [2, 3],
      ],
      "average"
    ),
    measurements(
      ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5"],
      [[8], [10], [12], [15], [18]],
      "total"
    ),
    tally(["Books", "Sports", "Weather"], [4, 3, 2]),
    totals(["Books", "Sports", "Weather"], [4, 3, 2]),
    measurements(
      ["Group A", "Group B"],
      [
        [4, 6],
        [8, 10],
      ],
      "average"
    ),
    measurements(
      ["Missing value", "Zero", "Recorded value"],
      [[null], [0], [1]],
      "total"
    ),
    tally(["Apples", "Bananas", "Grapes"], [4, 3, 1]),
    totals(["Apples", "Bananas", "Grapes"], [4, 3, 1]),
  ],
  "11-13": [
    tally(["Books", "Planets", "Plants"], [3, 2, 1]),
    tally(["Missing cell", "Duplicate row", "Extra spaces"], [1, 2, 3]),
    tally(["Date", "Number", "Text"], [2, 3, 1]),
    measurements(
      ["Water habitat", "Forest habitat", "Desert habitat"],
      [[2, 4], [6, 8], [3]],
      "average"
    ),
    measurements(
      ["Sample A", "Sample B", "Sample C"],
      [
        [3, 5, 7],
        [10, 12, 14],
        [20, 30, 40],
      ],
      "median"
    ),
    measurements(
      ["Bar chart", "Line chart", "Time series"],
      [
        [4, 5, 6],
        [8, 9, 10],
        [2, 3, 4],
      ],
      "average"
    ),
    measurements(
      ["Fantasy", "Science", "History"],
      [[90, 110], [140, 160], [70]],
      "average"
    ),
    measurements(
      ["Animals", "Weather", "Books"],
      [[2, 4], [5, 8], [1]],
      "average"
    ),
    tally(["Random sample", "Selected sample"], [5, 3]),
    measurements(
      ["Increasing trend", "Decreasing trend", "Stable trend"],
      [
        [2, 4, 6],
        [9, 6, 3],
        [3, 3, 3],
      ],
      "average"
    ),
    measurements(
      ["Sample A", "Sample B", "Sample C"],
      [
        [10, 11, 12],
        [8, 9, 10],
        [40, 42, 120],
      ],
      "average"
    ),
    measurements(
      ["Atlas", "Fiction book", "Science book"],
      [[90, 120], [140, 180], [60]],
      "total"
    ),
    tally(["Fantasy", "Science", "History"], [4, 2, 1]),
    measurements(
      ["Zero-based axis", "Truncated axis", "Logarithmic axis"],
      [
        [1, 2],
        [8, 9],
        [4, 5],
      ],
      "average"
    ),
    tally(["Books", "Planets", "Plants"], [5, 3, 2]),
    tally(["Observations", "Interpretations", "Limitations"], [5, 3, 2]),
  ],
  "14-17": [
    tally(["Text", "Number", "Date"], [8, 5, 3]),
    measurements(
      ["Missing value", "Duplicate row", "Valid row"],
      [[null], [1, 1], [1, 1, 1, 1, 1]],
      "count",
      "lowest"
    ),
    tally(["Unique key", "Duplicate key", "Valid record"], [5, 2, 3]),
    tally(["Dates", "Numbers", "Units"], [3, 4, 2]),
    measurements(
      ["Sample A", "Sample B", "Sample C"],
      [
        [4, 5, 6, 7],
        [8, 10, 12, 14],
        [3, 4, 20, 21],
      ],
      "median"
    ),
    measurements(
      ["Books", "Planets", "Plants"],
      [
        [5, 7, 8],
        [10, 12, 16],
        [3, 4, 6],
      ],
      "average"
    ),
    tally(
      ["Matched join row", "Unmatched left row", "Duplicate key"],
      [5, 3, 1],
      "lowest"
    ),
    measurements(
      ["Week 1", "Week 2", "Week 3"],
      [
        [10, 12],
        [14, 18],
        [22, 24],
      ],
      "average"
    ),
    measurements(
      ["Reference group", "Possible outlier group", "Typical group"],
      [
        [4, 5, 6],
        [8, 10, 50],
        [3, 4, 5],
      ],
      "average"
    ),
    measurements(
      ["Increasing trend", "Decreasing trend", "Stable trend"],
      [
        [2, 4, 6],
        [9, 6, 3],
        [3, 3, 3],
      ],
      "median"
    ),
    measurements(
      ["Fantasy", "Science", "History"],
      [
        [5, 7, 8],
        [10, 12, 16],
        [3, 4, 6],
      ],
      "total"
    ),
    tally(["Matched key", "Missing key", "Duplicate key"], [5, 3, 1], "lowest"),
    tally(["Random sample", "Selected sample"], [5, 3]),
    tally(["Views", "Clicks", "Conversions"], [4, 3, 2]),
    tally(
      ["Imported records", "Validated records", "Flagged records"],
      [6, 2, 1],
      "lowest"
    ),
    tally(["Observations", "Interpretations", "Limitations"], [5, 3, 4]),
  ],
};

export function calculateCategoryScores(
  records: DataRecord[],
  categories: string[],
  metric: DataMetric
) {
  return categories.map(category => {
    const categoryRecords = records.filter(
      record => record.category === category
    );
    const values = categoryRecords
      .map(record => record.value)
      .filter((value): value is number => value !== null)
      .sort((left, right) => left - right);
    const total = values.reduce((sum, value) => sum + value, 0);
    const middle = Math.floor(values.length / 2);
    const score =
      metric === "count"
        ? categoryRecords.length
        : metric === "total"
          ? total
          : metric === "average"
            ? values.length
              ? total / values.length
              : 0
            : values.length % 2 === 0
              ? values.length
                ? (values[middle - 1] + values[middle]) / 2
                : 0
              : (values[middle] ?? 0);
    return { category, score };
  });
}

export function getDataMission(
  exerciseId: string,
  requestedAgeGroup?: AgeGroupId
): DataMission | null {
  const match = exerciseId.match(/^(5-7|8-10|11-13|14-17):data-(\d{2})$/);
  const missionNumber = match ? Number(match[2]) : 0;
  const ageGroup = requestedAgeGroup ?? (match?.[1] as AgeGroupId | undefined);
  const scenario = ageGroup
    ? dataScenarios[ageGroup][missionNumber - 1]
    : undefined;
  return scenario
    ? {
        id: missionNumber,
        metric: scenario.metric,
        direction: scenario.direction,
      }
    : null;
}

export function createDataChallenge(
  exerciseId: string,
  ageGroup: AgeGroupId = "8-10"
): DataChallenge {
  const requestedMission = getDataMission(exerciseId, ageGroup);
  if (!requestedMission) {
    throw new Error(`Unknown Data Analysis exercise: ${exerciseId}`);
  }
  const scenario = dataScenarios[ageGroup][requestedMission.id - 1];
  const categories = scenario.categories;
  let recordNumber = 0;
  const records = categories.flatMap((category, categoryIndex) =>
    scenario.values[categoryIndex].map(value => ({
      item: `item-${++recordNumber}`,
      category,
      value,
    }))
  );
  const scores = calculateCategoryScores(records, categories, scenario.metric);
  const sorted = [...scores].sort((left, right) =>
    scenario.direction === "highest"
      ? right.score - left.score
      : left.score - right.score
  );
  const mission = {
    id: requestedMission.id,
    metric: scenario.metric,
    direction: scenario.direction,
  };
  const questions = [
    {
      metric: scenario.metric,
      direction: scenario.direction,
      answer: sorted[0].category,
    },
  ];

  return { mission, records, categories, questions };
}

export function getDataChallengeQuestion(
  metric: DataMetric,
  direction: DataDirection = "highest"
) {
  const questions: Record<DataMetric, { highest: string; lowest: string }> = {
    count: {
      highest: "Quale categoria contiene più record?",
      lowest: "Quale categoria contiene meno record?",
    },
    total: {
      highest: "Quale categoria ha il totale dei valori più alto?",
      lowest: "Quale categoria ha il totale dei valori più basso?",
    },
    average: {
      highest: "Quale categoria ha la media dei valori più alta?",
      lowest: "Quale categoria ha la media dei valori più bassa?",
    },
    median: {
      highest: "Quale categoria ha la mediana più alta?",
      lowest: "Quale categoria ha la mediana più bassa?",
    },
  };
  return questions[metric][direction];
}
