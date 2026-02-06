export interface QuizQuestion {
  question: string
  options: string[]
  correctIndex: number
}

export interface TopicQuiz {
  [topic: string]: QuizQuestion[]
}

// Each topic has 10-15 questions, we'll randomly pick 5 each time
export const quizData: TopicQuiz = {
  // React JS Topics
  'Introduction to React JS': [
    { question: 'What is React?', options: ['A database', 'A JavaScript library for building UIs', 'A programming language', 'An operating system'], correctIndex: 1 },
    { question: 'Who developed React?', options: ['Google', 'Microsoft', 'Facebook (Meta)', 'Amazon'], correctIndex: 2 },
    { question: 'What does JSX stand for?', options: ['JavaScript XML', 'Java Syntax Extension', 'JSON XML', 'JavaScript Extension'], correctIndex: 0 },
    { question: 'React is used for building?', options: ['Mobile apps only', 'User interfaces', 'Databases', 'Servers only'], correctIndex: 1 },
    { question: 'React follows which programming paradigm?', options: ['Procedural', 'Declarative', 'Machine code', 'Assembly'], correctIndex: 1 },
    { question: 'React was first released in?', options: ['2010', '2013', '2015', '2018'], correctIndex: 1 },
    { question: 'React uses which type of DOM?', options: ['Real DOM only', 'Virtual DOM', 'Shadow DOM', 'No DOM'], correctIndex: 1 },
    { question: 'JSX is converted to JavaScript by?', options: ['Browser', 'Babel', 'Node.js', 'React itself'], correctIndex: 1 },
    { question: 'React is a?', options: ['Full framework', 'Library', 'Language', 'Database'], correctIndex: 1 },
    { question: 'React components can be written as?', options: ['Only classes', 'Only functions', 'Functions or classes', 'Only HTML'], correctIndex: 2 },
    { question: 'What is the file extension for React components?', options: ['.react', '.jsx or .js', '.html', '.css'], correctIndex: 1 },
    { question: 'React is mainly used for?', options: ['Backend', 'Frontend', 'Database management', 'Operating systems'], correctIndex: 1 },
  ],
  'Components and Props': [
    { question: 'What are React components?', options: ['Database tables', 'Reusable pieces of UI', 'CSS styles', 'HTML files'], correctIndex: 1 },
    { question: 'Props in React are?', options: ['Mutable data', 'Read-only data passed to components', 'Database connections', 'CSS properties'], correctIndex: 1 },
    { question: 'Which is a valid way to create a component?', options: ['function MyComponent() {}', 'component MyComponent() {}', 'create MyComponent() {}', 'new Component()'], correctIndex: 0 },
    { question: 'Props are passed from?', options: ['Child to parent', 'Parent to child', 'Sibling to sibling', 'None of these'], correctIndex: 1 },
    { question: 'Components must return?', options: ['A string', 'JSX or null', 'An array only', 'A number'], correctIndex: 1 },
    { question: 'Can props be modified inside a component?', options: ['Yes always', 'No, props are read-only', 'Only in class components', 'Only in functions'], correctIndex: 1 },
    { question: 'Default props are used when?', options: ['Always', 'When no prop value is passed', 'Never', 'Only in production'], correctIndex: 1 },
    { question: 'props.children refers to?', options: ['Parent component', 'Content between opening and closing tags', 'CSS children', 'Nothing'], correctIndex: 1 },
    { question: 'Component names should start with?', options: ['Lowercase', 'Uppercase', 'Numbers', 'Symbols'], correctIndex: 1 },
    { question: 'Functional components are also called?', options: ['Smart components', 'Stateless components', 'Class components', 'None'], correctIndex: 1 },
    { question: 'Props can be?', options: ['Only strings', 'Only numbers', 'Any JavaScript value', 'Only objects'], correctIndex: 2 },
    { question: 'What is prop drilling?', options: ['Deleting props', 'Passing props through many levels', 'Creating props', 'None'], correctIndex: 1 },
  ],
  'Lists & Keys': [
    { question: 'Why do we need keys in React lists?', options: ['For styling', 'To help React identify which items changed', 'For database', 'For routing'], correctIndex: 1 },
    { question: 'Which method is used to render lists in React?', options: ['forEach()', 'map()', 'filter()', 'reduce()'], correctIndex: 1 },
    { question: 'Keys should be?', options: ['Random', 'Unique among siblings', 'Same for all items', 'Optional'], correctIndex: 1 },
    { question: 'Using index as key is?', options: ['Always recommended', 'Never allowed', 'Okay when list is static', 'Required'], correctIndex: 2 },
    { question: 'Keys help React with?', options: ['Styling', 'Reconciliation', 'Routing', 'API calls'], correctIndex: 1 },
    { question: 'Where should keys be placed?', options: ['Inside child component', 'On the outermost element in map', 'Anywhere', 'On parent'], correctIndex: 1 },
    { question: 'Keys must be unique among?', options: ['Entire app', 'Siblings only', 'All components', 'None'], correctIndex: 1 },
    { question: 'Can keys be passed as props?', options: ['Yes, directly', 'No, keys are not accessible as props', 'Sometimes', 'Only in classes'], correctIndex: 1 },
    { question: 'What happens without keys?', options: ['App crashes', 'React shows warning and may have bugs', 'Nothing', 'Better performance'], correctIndex: 1 },
    { question: 'Best practice for keys is to use?', options: ['Random numbers', 'Unique IDs from data', 'Index always', 'Timestamps'], correctIndex: 1 },
    { question: 'Keys help optimize?', options: ['CSS', 'Re-rendering performance', 'API calls', 'Database'], correctIndex: 1 },
  ],
  'State & Events': [
    { question: 'What is state in React?', options: ['A country', 'Data that changes over time in a component', 'CSS property', 'HTML attribute'], correctIndex: 1 },
    { question: 'How do you update state in functional components?', options: ['this.setState()', 'useState hook', 'state = newValue', 'updateState()'], correctIndex: 1 },
    { question: 'Event handlers in React are named using?', options: ['lowercase', 'camelCase', 'UPPERCASE', 'snake_case'], correctIndex: 1 },
    { question: 'State updates in React are?', options: ['Synchronous', 'Asynchronous', 'Instant', 'None of these'], correctIndex: 1 },
    { question: 'useState returns?', options: ['Just the state', 'An array with state and setter', 'An object', 'A function'], correctIndex: 1 },
    { question: 'To prevent default form behavior, we use?', options: ['stop()', 'e.preventDefault()', 'return false', 'cancel()'], correctIndex: 1 },
    { question: 'State is?', options: ['Shared between components', 'Local to a component', 'Global always', 'None'], correctIndex: 1 },
    { question: 'Changing state causes?', options: ['Nothing', 'Re-render of component', 'Page reload', 'Error'], correctIndex: 1 },
    { question: 'Initial state is set?', options: ['After render', 'During first render', 'Never', 'On unmount'], correctIndex: 1 },
    { question: 'Event object in React is?', options: ['Native event', 'Synthetic event', 'No event', 'HTML event'], correctIndex: 1 },
    { question: 'Multiple state variables need?', options: ['Multiple useState calls', 'One useState only', 'useMultiState', 'None'], correctIndex: 0 },
    { question: 'onClick in React expects?', options: ['String', 'Function reference', 'Number', 'Boolean'], correctIndex: 1 },
  ],
  'Conditional Rendering': [
    { question: 'Conditional rendering means?', options: ['Rendering all components', 'Rendering components based on conditions', 'Never rendering', 'Random rendering'], correctIndex: 1 },
    { question: 'Which operator is commonly used for conditional rendering?', options: ['+ operator', 'Ternary operator', '/ operator', '% operator'], correctIndex: 1 },
    { question: '&& operator renders the right side when left side is?', options: ['False', 'True', 'Null', 'Undefined'], correctIndex: 1 },
    { question: 'To render nothing, a component can return?', options: ['0', 'null', 'empty string', 'false'], correctIndex: 1 },
    { question: 'Conditional rendering is useful for?', options: ['Showing loading states', 'Database queries', 'Server setup', 'None'], correctIndex: 0 },
    { question: 'if-else can be used in JSX?', options: ['Directly', 'No, use ternary or &&', 'Always', 'Never'], correctIndex: 1 },
    { question: 'Ternary operator syntax is?', options: ['if ? then : else', 'condition ? true : false', 'cond : true ? false', 'None'], correctIndex: 1 },
    { question: 'Short-circuit evaluation uses?', options: ['|| only', '&& operator', '== operator', '!= operator'], correctIndex: 1 },
    { question: 'Returning null from render?', options: ['Shows error', 'Renders nothing', 'Crashes app', 'Shows null text'], correctIndex: 1 },
    { question: 'Element variables are used for?', options: ['Storing elements conditionally', 'Styling', 'Routing', 'None'], correctIndex: 0 },
    { question: 'Switch statements can be used?', options: ['Inside JSX directly', 'Outside JSX, storing result', 'Never', 'Always inside'], correctIndex: 1 },
  ],
  'Routing using React Router': [
    { question: 'React Router is used for?', options: ['State management', 'Client-side routing', 'API calls', 'Styling'], correctIndex: 1 },
    { question: 'Which component defines a route?', options: ['<Link>', '<Route>', '<Router>', '<Path>'], correctIndex: 1 },
    { question: 'To navigate without page reload, we use?', options: ['<a> tag', '<Link> component', '<button>', '<nav>'], correctIndex: 1 },
    { question: 'useParams hook is used to?', options: ['Set routes', 'Get URL parameters', 'Navigate', 'Style components'], correctIndex: 1 },
    { question: 'BrowserRouter uses which type of URL?', options: ['Hash URLs', 'Clean URLs', 'Query URLs', 'None'], correctIndex: 1 },
    { question: 'useNavigate hook is for?', options: ['Styling', 'Programmatic navigation', 'Getting params', 'None'], correctIndex: 1 },
    { question: 'Nested routes allow?', options: ['Routes inside routes', 'Only one route', 'No routes', 'Styling'], correctIndex: 0 },
    { question: '<Outlet> is used for?', options: ['Exit routes', 'Render child routes', 'Style routes', 'None'], correctIndex: 1 },
    { question: 'Route path="*" is for?', options: ['Home page', '404 Not Found', 'All pages', 'None'], correctIndex: 1 },
    { question: 'useLocation returns?', options: ['Current URL info', 'Route params', 'Nothing', 'Query only'], correctIndex: 0 },
    { question: 'NavLink is different from Link because?', options: ['It has active styling', 'Its faster', 'No difference', 'Its slower'], correctIndex: 0 },
  ],
  'React Context': [
    { question: 'React Context is used for?', options: ['Routing', 'Sharing data without prop drilling', 'Styling', 'API calls'], correctIndex: 1 },
    { question: 'Which hook is used to consume context?', options: ['useState', 'useEffect', 'useContext', 'useReducer'], correctIndex: 2 },
    { question: 'createContext returns?', options: ['A component', 'A Provider and Consumer', 'A hook', 'A function'], correctIndex: 1 },
    { question: 'Context Provider wraps?', options: ['Only one component', 'Components that need the context', 'The entire app only', 'Nothing'], correctIndex: 1 },
    { question: 'Context is good for?', options: ['Local state', 'Global state like theme', 'Animations', 'Styling'], correctIndex: 1 },
    { question: 'Context default value is used when?', options: ['Always', 'No Provider is found', 'Never', 'On error'], correctIndex: 1 },
    { question: 'Can you have multiple contexts?', options: ['No', 'Yes', 'Only two', 'Only in classes'], correctIndex: 1 },
    { question: 'Context replaces?', options: ['State', 'Prop drilling', 'Components', 'Effects'], correctIndex: 1 },
    { question: 'useContext argument is?', options: ['Provider', 'Context object', 'Consumer', 'Value'], correctIndex: 1 },
    { question: 'Context causes re-render when?', options: ['Never', 'Value changes', 'Always', 'On mount only'], correctIndex: 1 },
    { question: 'Context is part of?', options: ['React DOM', 'React core', 'Third party', 'Node.js'], correctIndex: 1 },
  ],
  
  // Node JS Topics
  'Introduction to Node JS': [
    { question: 'Node.js is?', options: ['A browser', 'A JavaScript runtime', 'A database', 'A framework'], correctIndex: 1 },
    { question: 'Node.js runs on which engine?', options: ['SpiderMonkey', 'V8', 'Chakra', 'JavaScriptCore'], correctIndex: 1 },
    { question: 'Node.js is used for?', options: ['Frontend only', 'Backend/Server-side', 'Mobile only', 'None'], correctIndex: 1 },
    { question: 'npm stands for?', options: ['Node Package Manager', 'New Programming Method', 'Node Program Module', 'None'], correctIndex: 0 },
    { question: 'Node.js uses which programming model?', options: ['Multi-threaded blocking', 'Single-threaded non-blocking', 'No threads', 'None'], correctIndex: 1 },
    { question: 'Node.js was created by?', options: ['Brendan Eich', 'Ryan Dahl', 'Mark Zuckerberg', 'Linus Torvalds'], correctIndex: 1 },
    { question: 'Node.js handles I/O operations?', options: ['Synchronously', 'Asynchronously', 'Not at all', 'Randomly'], correctIndex: 1 },
    { question: 'package.json contains?', options: ['Images', 'Project metadata and dependencies', 'CSS', 'Nothing'], correctIndex: 1 },
    { question: 'require() is used to?', options: ['Install packages', 'Import modules', 'Export modules', 'Delete files'], correctIndex: 1 },
    { question: 'Node.js is written in?', options: ['Python', 'C++', 'Ruby', 'Java'], correctIndex: 1 },
    { question: 'Event loop in Node.js?', options: ['Handles async operations', 'Handles CSS', 'Handles HTML', 'None'], correctIndex: 0 },
  ],
  'Express JS': [
    { question: 'Express.js is?', options: ['A database', 'A Node.js web framework', 'A browser', 'An OS'], correctIndex: 1 },
    { question: 'Express is used for?', options: ['Building web apps and APIs', 'Mobile apps', 'Desktop apps', 'Games'], correctIndex: 0 },
    { question: 'app.get() handles which HTTP method?', options: ['POST', 'GET', 'PUT', 'DELETE'], correctIndex: 1 },
    { question: 'Middleware in Express?', options: ['Database', 'Functions that execute during request-response cycle', 'HTML files', 'CSS'], correctIndex: 1 },
    { question: 'Express.json() is used for?', options: ['Sending JSON', 'Parsing JSON request body', 'Creating JSON files', 'None'], correctIndex: 1 },
    { question: 'app.listen() starts?', options: ['Database', 'The server', 'A browser', 'Nothing'], correctIndex: 1 },
    { question: 'req object contains?', options: ['Response data', 'Request data', 'Nothing', 'CSS'], correctIndex: 1 },
    { question: 'res.send() is used to?', options: ['Receive data', 'Send response', 'Delete data', 'None'], correctIndex: 1 },
    { question: 'Express Router is for?', options: ['Modular routes', 'Database', 'Styling', 'None'], correctIndex: 0 },
    { question: 'next() in middleware?', options: ['Stops execution', 'Passes to next middleware', 'Returns error', 'None'], correctIndex: 1 },
    { question: 'app.use() registers?', options: ['Routes only', 'Middleware', 'Database', 'Views'], correctIndex: 1 },
  ],
  'REST APIs': [
    { question: 'REST stands for?', options: ['Random State Transfer', 'Representational State Transfer', 'Real State Transfer', 'None'], correctIndex: 1 },
    { question: 'Which HTTP method is used to create resources?', options: ['GET', 'POST', 'DELETE', 'PATCH'], correctIndex: 1 },
    { question: 'Which HTTP method retrieves data?', options: ['POST', 'GET', 'PUT', 'DELETE'], correctIndex: 1 },
    { question: 'REST APIs are?', options: ['Stateful', 'Stateless', 'Both', 'None'], correctIndex: 1 },
    { question: 'JSON stands for?', options: ['JavaScript Object Notation', 'Java Source Object', 'JavaScript Online', 'None'], correctIndex: 0 },
    { question: 'PUT method is used to?', options: ['Create', 'Update/Replace', 'Delete', 'Read'], correctIndex: 1 },
    { question: 'DELETE method?', options: ['Creates resource', 'Deletes resource', 'Updates resource', 'Reads resource'], correctIndex: 1 },
    { question: 'PATCH is for?', options: ['Full update', 'Partial update', 'Delete', 'Create'], correctIndex: 1 },
    { question: 'Status code 200 means?', options: ['Error', 'Success', 'Not found', 'Created'], correctIndex: 1 },
    { question: 'Status code 404 means?', options: ['Success', 'Not Found', 'Server Error', 'Created'], correctIndex: 1 },
    { question: 'Status code 201 means?', options: ['Error', 'Success', 'Created', 'Deleted'], correctIndex: 2 },
  ],

  // Gen AI Topics
  'Introduction to Generative AI': [
    { question: 'Generative AI creates?', options: ['Only analyzes data', 'New content like text, images', 'Hardware', 'Networks'], correctIndex: 1 },
    { question: 'ChatGPT is an example of?', options: ['Database', 'Generative AI', 'Operating System', 'Browser'], correctIndex: 1 },
    { question: 'LLM stands for?', options: ['Large Language Model', 'Little Language Module', 'Linear Learning Method', 'None'], correctIndex: 0 },
    { question: 'Generative AI can be used for?', options: ['Only images', 'Text, images, code, audio', 'Only text', 'Only audio'], correctIndex: 1 },
    { question: 'Training AI models requires?', options: ['Small data', 'Large amounts of data', 'No data', 'Only images'], correctIndex: 1 },
    { question: 'GPT stands for?', options: ['General Processing Tool', 'Generative Pre-trained Transformer', 'Global Program Test', 'None'], correctIndex: 1 },
    { question: 'Tokens in LLMs are?', options: ['Currency', 'Pieces of text', 'Images', 'None'], correctIndex: 1 },
    { question: 'Temperature in AI affects?', options: ['Speed', 'Randomness of output', 'Size', 'Nothing'], correctIndex: 1 },
    { question: 'Fine-tuning means?', options: ['Making AI smaller', 'Training on specific data', 'Deleting AI', 'None'], correctIndex: 1 },
    { question: 'AI hallucination is?', options: ['Good output', 'AI generating false info', 'Error message', 'None'], correctIndex: 1 },
    { question: 'DALL-E generates?', options: ['Text', 'Images', 'Audio', 'Video'], correctIndex: 1 },
  ],
  'Prompt Engineering': [
    { question: 'Prompt engineering is?', options: ['Building prompts for AI', 'Hardware engineering', 'Network setup', 'Database design'], correctIndex: 0 },
    { question: 'A good prompt should be?', options: ['Vague', 'Clear and specific', 'Very short always', 'Random'], correctIndex: 1 },
    { question: 'Context in prompts helps AI to?', options: ['Confuse', 'Understand better', 'Slow down', 'Crash'], correctIndex: 1 },
    { question: 'Zero-shot prompting means?', options: ['No examples given', 'Many examples', 'Only one example', 'None'], correctIndex: 0 },
    { question: 'Few-shot prompting includes?', options: ['No examples', 'A few examples', 'Thousands of examples', 'None'], correctIndex: 1 },
    { question: 'Chain of thought prompting?', options: ['Multiple prompts', 'Step-by-step reasoning', 'No prompts', 'Random'], correctIndex: 1 },
    { question: 'Role prompting assigns AI a?', options: ['Database', 'Specific role/persona', 'Nothing', 'Error'], correctIndex: 1 },
    { question: 'System prompts set?', options: ['User message', 'AI behavior/context', 'Database', 'Nothing'], correctIndex: 1 },
    { question: 'Prompt injection is a?', options: ['Feature', 'Security risk', 'Improvement', 'None'], correctIndex: 1 },
    { question: 'Output formatting in prompts?', options: ['Not possible', 'Can specify JSON, lists, etc', 'Only text', 'None'], correctIndex: 1 },
    { question: 'Longer prompts are always?', options: ['Better', 'Not always better', 'Worse', 'Same'], correctIndex: 1 },
  ],

  // DSA Topics
  'C++ Basics': [
    { question: 'C++ is?', options: ['A markup language', 'A programming language', 'A database', 'An OS'], correctIndex: 1 },
    { question: 'cout is used for?', options: ['Input', 'Output', 'Loops', 'Conditions'], correctIndex: 1 },
    { question: 'cin is used for?', options: ['Output', 'Input', 'Loops', 'Functions'], correctIndex: 1 },
    { question: 'int stores?', options: ['Decimal numbers', 'Integers', 'Characters', 'Strings'], correctIndex: 1 },
    { question: 'C++ file extension is?', options: ['.java', '.cpp', '.py', '.js'], correctIndex: 1 },
    { question: '#include is a?', options: ['Function', 'Preprocessor directive', 'Variable', 'Class'], correctIndex: 1 },
    { question: 'main() function is?', options: ['Optional', 'Entry point of program', 'Library function', 'None'], correctIndex: 1 },
    { question: 'double stores?', options: ['Integers', 'Decimal numbers', 'Characters', 'Booleans'], correctIndex: 1 },
    { question: 'bool can be?', options: ['Any number', 'true or false', 'Only true', 'Only false'], correctIndex: 1 },
    { question: 'endl is used for?', options: ['Ending program', 'New line', 'Comments', 'None'], correctIndex: 1 },
    { question: 'C++ was created by?', options: ['Dennis Ritchie', 'Bjarne Stroustrup', 'James Gosling', 'None'], correctIndex: 1 },
  ],
  'Arrays': [
    { question: 'Array index starts from?', options: ['1', '0', '-1', '10'], correctIndex: 1 },
    { question: 'Arrays store?', options: ['Different types', 'Same type elements', 'Only strings', 'Only objects'], correctIndex: 1 },
    { question: 'Array size is?', options: ['Dynamic always', 'Fixed at declaration', 'Unlimited', 'None'], correctIndex: 1 },
    { question: 'Accessing array element is?', options: ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'], correctIndex: 1 },
    { question: 'arr[2] accesses which element?', options: ['First', 'Second', 'Third', 'Fourth'], correctIndex: 2 },
    { question: 'Array elements are stored?', options: ['Randomly', 'Contiguously in memory', 'Separately', 'None'], correctIndex: 1 },
    { question: 'Inserting at end of array is?', options: ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'], correctIndex: 1 },
    { question: 'Inserting at beginning is?', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], correctIndex: 1 },
    { question: '2D array is?', options: ['Array of arrays', 'Single array', 'Not possible', 'None'], correctIndex: 0 },
    { question: 'Array length can change after creation?', options: ['Yes', 'No (static arrays)', 'Sometimes', 'Always'], correctIndex: 1 },
    { question: 'Traversing array is?', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], correctIndex: 1 },
  ],
  'Linked List': [
    { question: 'Linked list nodes contain?', options: ['Only data', 'Data and pointer to next', 'Only pointer', 'None'], correctIndex: 1 },
    { question: 'First node is called?', options: ['Tail', 'Head', 'Root', 'Leaf'], correctIndex: 1 },
    { question: 'Linked list insertion at head is?', options: ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'], correctIndex: 1 },
    { question: 'Linked list uses?', options: ['Contiguous memory', 'Non-contiguous memory', 'No memory', 'Stack memory only'], correctIndex: 1 },
    { question: 'Last node points to?', options: ['Head', 'NULL', 'Itself', 'Random'], correctIndex: 1 },
    { question: 'Doubly linked list has?', options: ['One pointer', 'Two pointers (next and prev)', 'No pointers', 'Three pointers'], correctIndex: 1 },
    { question: 'Circular linked list?', options: ['Has no end', 'Last points to first', 'Is not valid', 'None'], correctIndex: 1 },
    { question: 'Accessing middle element is?', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], correctIndex: 1 },
    { question: 'Deletion at head is?', options: ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'], correctIndex: 1 },
    { question: 'Linked list vs array: insertion is?', options: ['Slower', 'Faster (O(1) if position known)', 'Same', 'Not possible'], correctIndex: 1 },
    { question: 'Searching in linked list is?', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], correctIndex: 1 },
  ],
  'Binary Search': [
    { question: 'Binary search requires array to be?', options: ['Unsorted', 'Sorted', 'Empty', 'Random'], correctIndex: 1 },
    { question: 'Binary search time complexity is?', options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'], correctIndex: 1 },
    { question: 'Binary search divides array into?', options: ['3 parts', '2 halves', '4 parts', '10 parts'], correctIndex: 1 },
    { question: 'Binary search is better than linear for?', options: ['Small arrays', 'Large sorted arrays', 'Unsorted arrays', 'None'], correctIndex: 1 },
    { question: 'Binary search compares with?', options: ['First element', 'Last element', 'Middle element', 'Random element'], correctIndex: 2 },
    { question: 'If target < mid, search in?', options: ['Right half', 'Left half', 'Both halves', 'None'], correctIndex: 1 },
    { question: 'If target > mid, search in?', options: ['Left half', 'Right half', 'Both halves', 'None'], correctIndex: 1 },
    { question: 'Binary search can be implemented?', options: ['Only iteratively', 'Only recursively', 'Both ways', 'Neither'], correctIndex: 2 },
    { question: 'Worst case comparisons for n elements?', options: ['n', 'log n', 'n²', '1'], correctIndex: 1 },
    { question: 'Binary search space complexity (iterative)?', options: ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'], correctIndex: 1 },
    { question: 'Lower bound finds?', options: ['Largest element', 'First element >= target', 'Last element', 'None'], correctIndex: 1 },
  ],
  'Sorting': [
    { question: 'Bubble sort time complexity (worst)?', options: ['O(n)', 'O(n²)', 'O(log n)', 'O(1)'], correctIndex: 1 },
    { question: 'Which is the fastest sorting algorithm?', options: ['Bubble sort', 'Quick sort', 'Selection sort', 'Insertion sort'], correctIndex: 1 },
    { question: 'Merge sort uses which technique?', options: ['Greedy', 'Divide and Conquer', 'Dynamic Programming', 'Backtracking'], correctIndex: 1 },
    { question: 'Stable sorting maintains?', options: ['Speed', 'Order of equal elements', 'Memory', 'None'], correctIndex: 1 },
    { question: 'Quick sort average time complexity?', options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'], correctIndex: 1 },
    { question: 'Merge sort time complexity?', options: ['O(n²)', 'O(n log n)', 'O(n)', 'O(log n)'], correctIndex: 1 },
    { question: 'Selection sort finds?', options: ['Maximum', 'Minimum in unsorted part', 'Random element', 'None'], correctIndex: 1 },
    { question: 'Insertion sort is good for?', options: ['Large arrays', 'Nearly sorted arrays', 'Random arrays', 'None'], correctIndex: 1 },
    { question: 'Heap sort uses?', options: ['Array', 'Heap data structure', 'Linked list', 'Tree'], correctIndex: 1 },
    { question: 'Counting sort is?', options: ['Comparison based', 'Non-comparison based', 'Slow', 'None'], correctIndex: 1 },
    { question: 'Quick sort worst case?', options: ['O(n log n)', 'O(n²)', 'O(n)', 'O(1)'], correctIndex: 1 },
  ],
  'Recursion': [
    { question: 'Recursion is?', options: ['Loop', 'Function calling itself', 'Class', 'Variable'], correctIndex: 1 },
    { question: 'Every recursion needs?', options: ['Only recursive case', 'Base case', 'No conditions', 'Loops'], correctIndex: 1 },
    { question: 'Recursion uses which memory?', options: ['Heap', 'Stack', 'Register', 'Cache'], correctIndex: 1 },
    { question: 'Without base case, recursion causes?', options: ['Fast execution', 'Stack overflow', 'Memory optimization', 'None'], correctIndex: 1 },
    { question: 'Factorial is calculated using?', options: ['Only loops', 'Recursion or loops', 'Only recursion', 'None'], correctIndex: 1 },
    { question: 'Fibonacci sequence uses?', options: ['No recursion', 'Recursion', 'Only arrays', 'None'], correctIndex: 1 },
    { question: 'Tail recursion is?', options: ['Slower', 'Optimizable by compiler', 'Not valid', 'None'], correctIndex: 1 },
    { question: 'Recursion vs iteration: space?', options: ['Same', 'Recursion uses more stack', 'Iteration uses more', 'None'], correctIndex: 1 },
    { question: 'Tree traversals use?', options: ['Only loops', 'Recursion', 'No traversal', 'None'], correctIndex: 1 },
    { question: 'Divide and conquer uses?', options: ['No recursion', 'Recursion', 'Only loops', 'Nothing'], correctIndex: 1 },
    { question: 'Memoization with recursion?', options: ['Slows down', 'Speeds up by caching', 'No effect', 'Crashes'], correctIndex: 1 },
  ],
}

// Shuffle array using Fisher-Yates algorithm
const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

// Get 5 random questions for a topic
export const getQuizForTopic = (topicName: string): QuizQuestion[] => {
  // Check if we have specific questions for this topic
  if (quizData[topicName] && quizData[topicName].length >= 5) {
    // Shuffle all questions and pick first 5
    const shuffled = shuffleArray(quizData[topicName])
    return shuffled.slice(0, 5)
  }
  
  // Generate generic questions based on topic name
  const genericQuestions: QuizQuestion[] = [
    {
      question: `What is the main purpose of "${topicName}"?`,
      options: ['To complicate things', 'To solve specific problems efficiently', 'It has no purpose', 'To slow down development'],
      correctIndex: 1
    },
    {
      question: `"${topicName}" is important because?`,
      options: ['It is not important', 'It helps in building better applications', 'It makes code slower', 'None of these'],
      correctIndex: 1
    },
    {
      question: `Which best describes "${topicName}"?`,
      options: ['A random concept', 'A fundamental programming concept', 'An outdated technology', 'A hardware component'],
      correctIndex: 1
    },
    {
      question: `Learning "${topicName}" helps with?`,
      options: ['Nothing', 'Problem solving and development', 'Making errors', 'Avoiding coding'],
      correctIndex: 1
    },
    {
      question: `"${topicName}" is commonly used in?`,
      options: ['Cooking', 'Software development', 'Gardening', 'Sports'],
      correctIndex: 1
    },
    {
      question: `Which skill is required for "${topicName}"?`,
      options: ['No skills', 'Logical thinking', 'Cooking skills', 'None'],
      correctIndex: 1
    },
    {
      question: `"${topicName}" was created to?`,
      options: ['Create problems', 'Solve programming challenges', 'Do nothing', 'Replace hardware'],
      correctIndex: 1
    },
    {
      question: `A developer should learn "${topicName}" because?`,
      options: ['It is useless', 'It improves coding skills', 'It is obsolete', 'None'],
      correctIndex: 1
    },
    {
      question: `"${topicName}" is related to?`,
      options: ['Music', 'Computer Science', 'Art', 'Geography'],
      correctIndex: 1
    },
    {
      question: `Understanding "${topicName}" requires?`,
      options: ['No effort', 'Practice and study', 'Only reading', 'Nothing'],
      correctIndex: 1
    },
  ]
  
  // Shuffle and return 5
  return shuffleArray(genericQuestions).slice(0, 5)
}
