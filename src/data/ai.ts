export interface Book {
  title: string;
  author: string;
  publisher: 'oreilly' | 'manning' | 'independent';
  year: string;
  blurb: string;
  url: string;
  tag: string;
}

/** A node in a flow diagram. `sub` is a small mono line under the label. */
export interface FlowNode {
  id: string;
  label: string;
  sub?: string;
}

/**
 * A stepped flow diagram: columns left to right (top to bottom on phones),
 * each holding one or more nodes. Each step lights some nodes up as the
 * focal green chip and explains them in the caption.
 */
export interface Flow {
  id: string;
  title: string;
  columns: FlowNode[][];
  steps: { focus: string[]; caption: string }[];
  /** A note shown under the last column when the flow loops back. */
  loop?: string;
}

export type ResourceType = 'Course' | 'Video' | 'Paper' | 'Docs' | 'Article' | 'Book' | 'Tool';

export interface Resource {
  title: string;
  by: string;
  type: ResourceType;
  /** Rough time to work through it. */
  time: string;
  url: string;
  note: string;
}

/** Interactive demos built in src/scripts/ai-page.ts. */
export type Toy = 'linefit' | 'attention' | 'tokens' | 'embed';

export interface Stage {
  id: string;
  label: string;
  title: string;
  why: string;
  /** Two or three plain-English sentences. */
  intro: string;
  /** "You'll be able to…" */
  outcomes: string[];
  toys: Toy[];
  flows: Flow[];
  bookTitles: string[];
  resources: Resource[];
}

export const books: Book[] = [
  {
    title: 'AI Engineering',
    author: 'Chip Huyen',
    publisher: 'oreilly',
    year: '2025',
    blurb: 'The definitive field guide to building applications on foundation models — evals, RAG, agents, and shipping. Start here for modern AI.',
    url: 'https://www.oreilly.com/library/view/ai-engineering/9781098166298/',
    tag: 'LLMs',
  },
  {
    title: 'Designing Machine Learning Systems',
    author: 'Chip Huyen',
    publisher: 'oreilly',
    year: '2022',
    blurb: 'ML from the production angle: data, training, deployment, monitoring. The book that teaches you the whole system, not just the model.',
    url: 'https://www.oreilly.com/library/view/designing-machine-learning/9781098107956/',
    tag: 'ML systems',
  },
  {
    title: 'Hands-On Machine Learning',
    author: 'Aurélien Géron',
    publisher: 'oreilly',
    year: '2022',
    blurb: 'The best practical introduction to classic ML and deep learning with scikit-learn, Keras, and TensorFlow. Code-first from page one.',
    url: 'https://www.oreilly.com/library/view/hands-on-machine-learning/9781098125967/',
    tag: 'Foundations',
  },
  {
    title: 'Fundamentals of Data Engineering',
    author: 'Joe Reis & Matt Housley',
    publisher: 'oreilly',
    year: '2022',
    blurb: 'How data actually moves through systems — pipelines, storage, orchestration. Essential context for anyone feeding models.',
    url: 'https://www.oreilly.com/library/view/fundamentals-of-data/9781098108298/',
    tag: 'Data',
  },
  {
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    publisher: 'oreilly',
    year: '2017',
    blurb: 'The canonical tour of databases, replication, and distributed systems. Timeless, and every serious engineer should read it.',
    url: 'https://www.oreilly.com/library/view/designing-data-intensive-applications/9781491903100/',
    tag: 'Data',
  },
  {
    title: 'Generative Deep Learning',
    author: 'David Foster',
    publisher: 'oreilly',
    year: '2023',
    blurb: 'Build models that create — text, images, music. A clear path from theory to working generative models.',
    url: 'https://www.oreilly.com/library/view/generative-deep-learning/9781098134174/',
    tag: 'Generative',
  },
  {
    title: 'Prompt Engineering for Generative AI',
    author: 'Phoenix & Taylor',
    publisher: 'oreilly',
    year: '2024',
    blurb: 'Practical techniques for steering LLMs reliably — a hands-on cookbook for prompts, chains, and structured outputs.',
    url: 'https://www.oreilly.com/library/view/prompt-engineering-for/9781098153427/',
    tag: 'LLMs',
  },
  {
    title: 'Practical Statistics for Data Scientists',
    author: 'Bruce, Bruce & Gedeck',
    publisher: 'oreilly',
    year: '2020',
    blurb: 'The statistics you actually need, explained in code and plain language. Fills the math gap most self-taught builders have.',
    url: 'https://www.oreilly.com/library/view/practical-statistics-for/9781492072935/',
    tag: 'Math',
  },
  {
    title: 'Deep Learning with Python',
    author: 'François Chollet',
    publisher: 'manning',
    year: '2021',
    blurb: 'The clearest deep-learning book there is, from the creator of Keras. Build intuition through working code.',
    url: 'https://www.manning.com/books/deep-learning-with-python-second-edition',
    tag: 'Deep learning',
  },
  {
    title: 'The Hundred-Page Machine Learning Book',
    author: 'Andriy Burkov',
    publisher: 'independent',
    year: '2019',
    blurb: 'All of ML in a hundred dense pages. The best single-evening overview if you want the map before the journey.',
    url: 'https://themlbook.com',
    tag: 'Foundations',
  },
  {
    title: 'Feature Engineering for Machine Learning',
    author: 'Zheng & Casari',
    publisher: 'oreilly',
    year: '2018',
    blurb: 'The often-neglected craft of turning raw data into features models can actually learn from.',
    url: 'https://www.oreilly.com/library/view/feature-engineering-for/9781491953242/',
    tag: 'Foundations',
  },
  {
    title: 'Machine Learning Design Patterns',
    author: 'Lakshmanan, Robinson & Munn',
    publisher: 'oreilly',
    year: '2020',
    blurb: 'Reusable solutions to the problems that come up again and again when you ship ML.',
    url: 'https://www.oreilly.com/library/view/machine-learning-design/9781098115777/',
    tag: 'ML systems',
  },
  {
    title: 'Reliable Machine Learning',
    author: 'Chen, Murphy, Parisa et al.',
    publisher: 'oreilly',
    year: '2022',
    blurb: 'Monitoring, validation, and operating ML in production — the unglamorous stuff that keeps systems honest.',
    url: 'https://www.oreilly.com/library/view/reliable-machine-learning/9781098106218/',
    tag: 'ML systems',
  },
  {
    title: 'Deep Learning for Coders with fastai and PyTorch',
    author: 'Howard & Gugger',
    publisher: 'oreilly',
    year: '2020',
    blurb: 'Top-down deep learning from the fastai founders — build working models first, understand later.',
    url: 'https://www.oreilly.com/library/view/deep-learning-for/9781492045526/',
    tag: 'Deep learning',
  },
  {
    title: 'Natural Language Processing with Transformers',
    author: 'Tunstall, von Werra & Wolf',
    publisher: 'oreilly',
    year: '2022',
    blurb: 'The Hugging Face guide to transformers — fine-tuning, tokenization, and the models behind modern NLP.',
    url: 'https://www.oreilly.com/library/view/natural-language-processing/9781098136796/',
    tag: 'Deep learning',
  },
  {
    title: 'Hands-On Large Language Models',
    author: 'Alammar & Grootendorst',
    publisher: 'oreilly',
    year: '2024',
    blurb: 'Visual, code-first tour of how LLMs actually work — embeddings, attention, fine-tuning, and prompting.',
    url: 'https://www.oreilly.com/library/view/hands-on-large-language/9781098150952/',
    tag: 'LLMs',
  },
];

export const stages: Stage[] = [
  {
    id: 'foundations',
    label: '01',
    title: 'Foundations',
    why: 'The maths vocabulary and the one loop everything else repeats.',
    intro:
      'Machine learning is mostly statistics with a computer doing the arithmetic. A model is a guess with settings you can adjust, and learning means nudging those settings until the guesses stop being wrong. Get comfortable with that loop and every later stage is a bigger version of it.',
    outcomes: [
      'Explain what a model, a parameter and a loss are, in a sentence each.',
      'Read a chart of training error and say whether a model is learning.',
      'Tell a correlation from a result you can act on.',
    ],
    toys: ['linefit'],
    flows: [],
    bookTitles: ['Practical Statistics for Data Scientists', 'The Hundred-Page Machine Learning Book', 'Feature Engineering for Machine Learning'],
    resources: [
      { title: 'Essence of linear algebra', by: '3Blue1Brown', type: 'Video', time: '3 h', url: 'https://www.3blue1brown.com/topics/linear-algebra', note: 'Vectors and matrices as pictures, not symbols. The best start there is.' },
      { title: 'Statistics and probability', by: 'Khan Academy', type: 'Course', time: 'Self-paced', url: 'https://www.khanacademy.org/math/statistics-probability', note: 'Fill the gaps at your own pace, with exercises.' },
      { title: 'StatQuest', by: 'Josh Starmer', type: 'Video', time: '10–20 min each', url: 'https://www.youtube.com/@statquest', note: 'Short, clear videos on one idea at a time.' },
      { title: 'Mathematics for Machine Learning', by: 'Deisenroth, Faisal & Ong', type: 'Book', time: 'Reference', url: 'https://mml-book.github.io/', note: 'A free book for when you want the maths properly.' },
    ],
  },
  {
    id: 'classic-ml',
    label: '02',
    title: 'Classical machine learning',
    why: 'The algorithms that still run most production ML.',
    intro:
      'Most machine learning in production is still not deep learning. It is a table of data, a well-chosen algorithm and a lot of care about what goes in. The craft is in the features, in honest evaluation, and in knowing when a simple model is enough.',
    outcomes: [
      'Train and evaluate a model on a real dataset with scikit-learn.',
      'Explain why you hold back test data, and what overfitting looks like.',
      'Pick a sensible baseline before reaching for anything fancy.',
    ],
    toys: [],
    flows: [
      {
        id: 'flow-workflow',
        title: 'From data to a model you can trust',
        columns: [
          [{ id: 'raw', label: 'Raw data', sub: 'rows and columns' }],
          [{ id: 'feat', label: 'Features', sub: 'clean, encode, scale' }],
          [{ id: 'train', label: 'Train set', sub: '80%' }, { id: 'test', label: 'Test set', sub: '20%, locked away' }],
          [{ id: 'fit', label: 'Fit model', sub: 'on train only' }],
          [{ id: 'eval', label: 'Evaluate', sub: 'on test' }],
          [{ id: 'ship', label: 'Ship', sub: 'and watch it' }],
        ],
        steps: [
          { focus: ['raw'], caption: 'Start with examples where you already know the answer: past sales, labelled emails, sensor readings.' },
          { focus: ['feat'], caption: 'Turn the raw columns into features the algorithm can use. This is where most of the gains are.' },
          { focus: ['train', 'test'], caption: 'Split before you look too closely. The test set is a sealed exam the model never sees while learning.' },
          { focus: ['fit'], caption: 'Fit the model on the training set: the same nudge-the-error loop as stage 01, with more settings.' },
          { focus: ['eval'], caption: 'Score it on the test set. Great on train and poor on test means it memorised instead of learning: overfitting.' },
          { focus: ['ship'], caption: 'Only then ship it, and keep measuring. The world changes and the model does not, unless you retrain it.' },
        ],
      },
    ],
    bookTitles: ['Hands-On Machine Learning', 'Designing Machine Learning Systems', 'Machine Learning Design Patterns'],
    resources: [
      { title: 'Machine Learning Crash Course', by: 'Google', type: 'Course', time: '15 h', url: 'https://developers.google.com/machine-learning/crash-course', note: 'A fast, well-made tour with interactive exercises.' },
      { title: 'Intro to Machine Learning', by: 'Kaggle Learn', type: 'Course', time: '3 h', url: 'https://www.kaggle.com/learn/intro-to-machine-learning', note: 'Hands on in the browser, with real data from the first lesson.' },
      { title: 'Machine Learning Specialization', by: 'Andrew Ng, DeepLearning.AI', type: 'Course', time: '2–3 months part-time', url: 'https://www.coursera.org/specializations/machine-learning-introduction', note: 'The classic course, rebuilt. Free to audit.' },
      { title: 'scikit-learn user guide', by: 'scikit-learn', type: 'Docs', time: 'Reference', url: 'https://scikit-learn.org/stable/user_guide.html', note: 'Explains each algorithm as well as how to call it.' },
      { title: 'Rules of Machine Learning', by: 'Google', type: 'Article', time: '1 h', url: 'https://developers.google.com/machine-learning/guides/rules-of-ml', note: 'Hard-won advice on shipping ML. Rule one: do not be afraid to launch without it.' },
    ],
  },
  {
    id: 'deep-learning',
    label: '03',
    title: 'Deep learning',
    why: 'Neural networks, training at scale, and attention.',
    intro:
      'A neural network is a stack of simple layers. Each one turns its input into a slightly more useful description, and training adjusts millions of settings at once with the same loop from stage 01. Transformers added attention: every word gets to look at every other word before deciding what it means.',
    outcomes: [
      'Describe a forward pass and backpropagation without hand-waving.',
      'Train a small image or text model and read its loss curve.',
      'Explain what attention does, using a sentence as the example.',
    ],
    toys: ['attention'],
    flows: [
      {
        id: 'flow-forward',
        title: 'A forward pass, then learning',
        columns: [
          [{ id: 'in', label: 'Input', sub: 'pixels' }],
          [{ id: 'l1', label: 'Layer 1', sub: 'edges' }],
          [{ id: 'l2', label: 'Layer 2', sub: 'shapes' }],
          [{ id: 'l3', label: 'Layer 3', sub: 'parts: ear, eye' }],
          [{ id: 'out', label: 'Output', sub: 'cat 0.92' }],
        ],
        steps: [
          { focus: ['in'], caption: 'The image arrives as numbers: one per pixel.' },
          { focus: ['l1'], caption: 'The first layer responds to simple patterns such as edges and corners.' },
          { focus: ['l2', 'l3'], caption: 'Deeper layers combine those into shapes, then into parts. Nobody programs this; it is learned.' },
          { focus: ['out'], caption: 'The last layer turns it into scores. Here it is 92% sure it is a cat.' },
          { focus: ['l1', 'l2', 'l3'], caption: 'If the answer was wrong, backpropagation sends the error back through every layer and nudges each weight a little.' },
        ],
      },
    ],
    bookTitles: ['Deep Learning with Python', 'Deep Learning for Coders with fastai and PyTorch', 'Generative Deep Learning', 'Natural Language Processing with Transformers'],
    resources: [
      { title: 'Neural networks', by: '3Blue1Brown', type: 'Video', time: '2 h', url: 'https://www.3blue1brown.com/topics/neural-networks', note: 'The clearest picture of what a network and backpropagation are doing.' },
      { title: 'Neural Networks: Zero to Hero', by: 'Andrej Karpathy', type: 'Course', time: '15+ h', url: 'https://karpathy.ai/zero-to-hero.html', note: 'Build everything from scratch in code, up to a small GPT.' },
      { title: 'Practical Deep Learning for Coders', by: 'fast.ai', type: 'Course', time: '30 h', url: 'https://course.fast.ai/', note: 'Top down: working models first, theory as you need it. Free.' },
      { title: 'Dive into Deep Learning', by: 'Zhang, Lipton, Li & Smola', type: 'Book', time: 'Reference', url: 'https://d2l.ai/', note: 'A free interactive book with runnable code for every chapter.' },
      { title: 'The Illustrated Transformer', by: 'Jay Alammar', type: 'Article', time: '30 min', url: 'https://jalammar.github.io/illustrated-transformer/', note: 'Attention, explained in pictures. Read before the paper.' },
      { title: 'Attention Is All You Need', by: 'Vaswani et al., 2017', type: 'Paper', time: '1 h', url: 'https://arxiv.org/abs/1706.03762', note: 'The paper that introduced the transformer.' },
    ],
  },
  {
    id: 'llms',
    label: '04',
    title: 'LLMs & agents',
    why: 'Foundation models, retrieval and agents: the modern stack.',
    intro:
      'A large language model reads text as tokens and predicts the next one, over and over. Scale that up and it can draft, summarise and reason. On its own it only knows what it was trained on, so real systems fetch your documents for it, give it tools, and let it act in a loop. That loop is an agent.',
    outcomes: [
      'Estimate the tokens, and so the cost, of a prompt before you send it.',
      'Build a basic retrieval pipeline over your own documents.',
      'Say when an agent helps, and when a single call is safer.',
    ],
    toys: ['tokens', 'embed'],
    flows: [
      {
        id: 'flow-rag',
        title: 'Retrieval-augmented generation, step by step',
        columns: [
          [{ id: 'q', label: 'Question', sub: '“Refund window?”' }],
          [{ id: 'emb', label: 'Embed', sub: 'question → vector' }],
          [{ id: 'search', label: 'Search', sub: 'your documents' }],
          [{ id: 'top', label: 'Top passages', sub: '3 most similar' }],
          [{ id: 'prompt', label: 'Prompt', sub: 'question + passages' }],
          [{ id: 'model', label: 'Model', sub: 'reads it all' }],
          [{ id: 'ans', label: 'Answer', sub: 'with sources' }],
        ],
        steps: [
          { focus: ['q'], caption: 'A user asks something the model was never trained on: your own policy.' },
          { focus: ['emb'], caption: 'The question becomes an embedding: a list of numbers that captures its meaning.' },
          { focus: ['search', 'top'], caption: 'Your documents were embedded ahead of time. The nearest ones to the question come back, even if they use different words.' },
          { focus: ['prompt'], caption: 'The passages are pasted into the prompt next to the question, with an instruction to answer only from them.' },
          { focus: ['model', 'ans'], caption: 'The model answers from what it was handed and cites it, so a person can check. Grounded, not guessed.' },
        ],
      },
    ],
    bookTitles: ['AI Engineering', 'Hands-On Large Language Models', 'Prompt Engineering for Generative AI'],
    resources: [
      { title: 'Intro to Large Language Models', by: 'Andrej Karpathy', type: 'Video', time: '1 h', url: 'https://www.youtube.com/watch?v=zjkBMFhNj_g', note: 'The best hour-long overview of what an LLM is and is not.' },
      { title: 'Transformers, the tech behind LLMs', by: '3Blue1Brown', type: 'Video', time: '30 min', url: 'https://www.youtube.com/watch?v=wjZofJX0v4M', note: 'How text flows through a GPT, drawn beautifully.' },
      { title: 'Code or weights?', by: 'rendoire', type: 'Video', time: '2 min', url: 'https://www.youtube.com/watch?v=6itcj3SHzjU', note: 'What a model is actually made of, told through the theft of Gemini’s code.' },
      { title: 'LLM Course', by: 'Hugging Face', type: 'Course', time: 'Self-paced', url: 'https://huggingface.co/learn/llm-course', note: 'Tokenisers, fine-tuning and the open model ecosystem, with code.' },
      { title: 'Let’s build the GPT Tokenizer', by: 'Andrej Karpathy', type: 'Video', time: '2 h', url: 'https://www.youtube.com/watch?v=zduSFxRajkE', note: 'Why tokens explain so many odd model behaviours.' },
      { title: 'Prompt engineering overview', by: 'Anthropic', type: 'Docs', time: '1 h', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview', note: 'Practical, tested techniques for getting reliable output.' },
      { title: 'Prompt engineering guide', by: 'OpenAI', type: 'Docs', time: '1 h', url: 'https://developers.openai.com/api/docs/guides/prompt-engineering', note: 'The same craft from another lab. Read both and compare.' },
      { title: 'Building effective agents', by: 'Anthropic', type: 'Article', time: '20 min', url: 'https://www.anthropic.com/research/building-effective-agents', note: 'Start simple: most problems need a workflow, not an agent.' },
      { title: 'Retrieval-Augmented Generation', by: 'Lewis et al., 2020', type: 'Paper', time: '1 h', url: 'https://arxiv.org/abs/2005.11401', note: 'The paper that named RAG.' },
      { title: 'Model Context Protocol', by: 'modelcontextprotocol.io', type: 'Docs', time: '30 min', url: 'https://modelcontextprotocol.io', note: 'The open standard for plugging tools and data into models.' },
    ],
  },
  {
    id: 'production',
    label: '05',
    title: 'Production & data systems',
    why: 'The system around the model, where products live or die.',
    intro:
      'The model is rarely the part that fails. Pipelines break, data drifts, costs creep up and nobody notices quality slipping. This stage is about the system around the model: where the data comes from, how you test a change, and how you know it still works next month.',
    outcomes: [
      'Sketch the path from raw data to a served prediction.',
      'Run evaluations on every change, the way you run tests.',
      'Name the signals that tell you a model is degrading.',
    ],
    toys: [],
    flows: [
      {
        id: 'flow-mlops',
        title: 'The loop around the model',
        columns: [
          [{ id: 'src', label: 'Sources', sub: 'apps, logs, files' }],
          [{ id: 'pipe', label: 'Pipeline', sub: 'clean, validate' }],
          [{ id: 'tr', label: 'Train + evaluate', sub: 'tests for models' }],
          [{ id: 'reg', label: 'Registry', sub: 'versioned models' }],
          [{ id: 'serve', label: 'Serve', sub: 'API, batch' }],
          [{ id: 'mon', label: 'Monitor', sub: 'quality, drift, cost' }],
        ],
        steps: [
          { focus: ['src', 'pipe'], caption: 'Data arrives from many places. The pipeline cleans it and rejects anything malformed before it reaches a model.' },
          { focus: ['tr'], caption: 'Every change is trained and scored against a fixed evaluation set, so you can see a regression before users do.' },
          { focus: ['reg'], caption: 'Models are versioned like code. You can say exactly what is running, and roll back.' },
          { focus: ['serve'], caption: 'Serving is the part users touch: latency and cost matter as much as accuracy.' },
          { focus: ['mon'], caption: 'Monitoring watches for drift: the world moving away from the training data. When it does, the loop runs again.' },
        ],
        loop: 'Drift or poor results feed new data back to the start',
      },
    ],
    bookTitles: ['Designing Data-Intensive Applications', 'Fundamentals of Data Engineering', 'Reliable Machine Learning'],
    resources: [
      { title: 'Hidden Technical Debt in Machine Learning Systems', by: 'Sculley et al., 2015', type: 'Paper', time: '45 min', url: 'https://papers.nips.cc/paper_files/paper/2015/hash/86df7dcfd896fcaf2674f757a2463eba-Abstract.html', note: 'Why the model is the small box in the middle of a large system.' },
      { title: 'Made With ML', by: 'Goku Mohandas', type: 'Course', time: 'Self-paced', url: 'https://madewithml.com/', note: 'From notebook to a tested, deployed and monitored system.' },
      { title: 'Full Stack Deep Learning', by: 'FSDL, 2022', type: 'Course', time: 'Self-paced', url: 'https://fullstackdeeplearning.com/course/2022/', note: 'Lectures on shipping ML products, not just training models.' },
      { title: 'MLOps: continuous delivery for ML', by: 'Google Cloud', type: 'Docs', time: '1 h', url: 'https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning', note: 'The maturity levels, from manual to fully automated.' },
      { title: 'Building LLM applications for production', by: 'Chip Huyen', type: 'Article', time: '45 min', url: 'https://huyenchip.com/2023/04/11/llm-engineering.html', note: 'Cost, latency and evaluation once the demo is over.' },
      { title: 'Patterns for building LLM-based systems', by: 'Eugene Yan', type: 'Article', time: '1 h', url: 'https://eugeneyan.com/writing/llm-patterns/', note: 'Evals, retrieval, caching and guardrails, with examples.' },
    ],
  },
];

export interface Term {
  term: string;
  def: string;
  group: string;
  /** key into the MiniViz diagrams */
  viz: string;
  /** The explainer diagram for this term. */
  flow: Omit<Flow, 'id' | 'title'>;
  /** An interactive demo elsewhere on the page that shows it in action. */
  tryIt?: { href: string; label: string };
}

const n = (id: string, label: string, sub?: string): FlowNode => ({ id, label, sub });

export const glossary: Term[] = [
  {
    term: 'Machine learning', group: 'Core', viz: 'ml',
    def: 'Programs that improve with data instead of explicit rules. They learn a mapping from inputs to outputs by example.',
    flow: {
      columns: [[n('ex', 'Examples', 'inputs + answers')], [n('learn', 'Learn', 'find the pattern')], [n('model', 'Model', 'the learned rules')], [n('pred', 'Prediction', 'for a new input')]],
      steps: [
        { focus: ['ex'], caption: 'Instead of writing rules, you collect examples with the right answers attached.' },
        { focus: ['learn', 'model'], caption: 'Training searches for the settings that reproduce those answers. The result is the model.' },
        { focus: ['pred'], caption: 'The model then answers cases it has never seen. That is the whole point.' },
      ],
    },
    tryIt: { href: '#toy-linefit', label: 'Train a tiny model in stage 01' },
  },
  {
    term: 'Neural network', group: 'Core', viz: 'nn',
    def: 'Connected layers of weighted neurons, trained to approximate a function. The building block of deep learning.',
    flow: {
      columns: [[n('x1', 'Input', 'a number'), n('x2', 'Input', 'a number'), n('x3', 'Input', 'a number')], [n('h1', 'Neuron', 'weighted sum'), n('h2', 'Neuron', 'weighted sum')], [n('y', 'Output', 'the answer')]],
      steps: [
        { focus: ['x1', 'x2', 'x3'], caption: 'Numbers come in: pixel values, word scores, sensor readings.' },
        { focus: ['h1', 'h2'], caption: 'Each neuron multiplies its inputs by weights, adds them up and passes the result on through a simple switch.' },
        { focus: ['y'], caption: 'Training adjusts every weight until the output matches the examples.' },
      ],
    },
  },
  {
    term: 'Deep learning', group: 'Core', viz: 'dl',
    def: 'Neural networks with many layers, which learn layered features automatically from raw data.',
    flow: {
      columns: [[n('raw', 'Raw input', 'pixels, sound, text')], [n('a', 'Layer', 'edges')], [n('b', 'Layer', 'shapes')], [n('c', 'Layer', 'objects')], [n('lab', 'Label', 'what it is')]],
      steps: [
        { focus: ['raw'], caption: 'Deep learning starts from raw data, with no hand-made features.' },
        { focus: ['a', 'b', 'c'], caption: 'Each layer builds on the one before: edges, then shapes, then whole objects. “Deep” just means many layers.' },
        { focus: ['lab'], caption: 'The last layer gives the answer.' },
      ],
    },
    tryIt: { href: '#flow-forward', label: 'Step through a forward pass in stage 03' },
  },
  {
    term: 'Foundation model', group: 'Core', viz: 'foundation',
    def: 'A large model trained on broad data that can be adapted to many tasks. GPT, Claude and Llama are examples.',
    flow: {
      columns: [[n('data', 'Broad data', 'web, books, code')], [n('pre', 'Pre-train', 'once, at great cost')], [n('fm', 'Foundation model', 'general purpose')], [n('chat', 'Chat', 'assistants'), n('code', 'Code', 'writing software'), n('search', 'Search', 'finding answers')]],
      steps: [
        { focus: ['data', 'pre'], caption: 'One enormous training run over a broad slice of human writing.' },
        { focus: ['fm'], caption: 'The result is general: it has not been built for any single job.' },
        { focus: ['chat', 'code', 'search'], caption: 'Then it is adapted to many jobs, cheaply, by prompting or light fine-tuning.' },
      ],
    },
  },
  {
    term: 'Large language model (LLM)', group: 'Core', viz: 'llm',
    def: 'A foundation model trained on text to predict the next token. At enough scale, that simple objective produces fluent, useful output.',
    flow: {
      columns: [[n('txt', 'Text so far', '“The cat sat on the”')], [n('tok', 'Tokens', 'pieces of text')], [n('m', 'Model', 'scores every option')], [n('next', 'Next token', '“mat” 71%')]],
      steps: [
        { focus: ['txt', 'tok'], caption: 'The text so far is split into tokens.' },
        { focus: ['m'], caption: 'The model scores every possible next token.' },
        { focus: ['next'], caption: 'One is picked and added to the text, and the loop runs again. A whole answer is this, repeated.' },
      ],
      loop: 'The new token joins the text and it goes round again',
    },
    tryIt: { href: '#toy-tokens', label: 'Split your own text into tokens in stage 04' },
  },
  {
    term: 'Hallucination', group: 'Core', viz: 'hallucination',
    def: 'When a model produces fluent but false output. LLMs predict likely text, not facts, which is why grounding matters.',
    flow: {
      columns: [[n('q', 'Question', 'what you ask')], [n('m', 'Model', 'predicts likely words')], [n('a', 'Confident answer', 'sounds certain')], [n('chk', 'Check a source', 'a document, the web')]],
      steps: [
        { focus: ['m'], caption: 'The model writes what is likely to come next, not what it has checked.' },
        { focus: ['a'], caption: 'Likely and true usually overlap. When they do not, the answer sounds just as sure.' },
        { focus: ['chk'], caption: 'The fix is to hand it sources and ask it to cite them, then check the citations.' },
      ],
    },
    tryIt: { href: '#flow-rag', label: 'See grounding with RAG in stage 04' },
  },
  {
    term: 'Multimodal', group: 'Core', viz: 'multimodal',
    def: 'Models that handle more than one medium, such as text, images and audio, in a single system.',
    flow: {
      columns: [[n('t', 'Text', 'a sentence'), n('i', 'Image', 'a photo'), n('au', 'Audio', 'a recording')], [n('enc', 'Encode', 'into one shared space')], [n('m', 'Model', 'one system')], [n('out', 'Answer', 'what it says')]],
      steps: [
        { focus: ['t', 'i', 'au'], caption: 'Different kinds of input arrive together: a photo and a question about it.' },
        { focus: ['enc'], caption: 'Each is turned into the same kind of numbers, so the model can relate them.' },
        { focus: ['m', 'out'], caption: 'One model reasons over all of it at once.' },
      ],
    },
  },
  {
    term: 'Transformer', group: 'Architecture', viz: 'transformer',
    def: 'The attention-based architecture behind modern LLMs. Self-attention lets each token weigh every other token in context.',
    flow: {
      columns: [[n('tok', 'Tokens', 'the input')], [n('att', 'Attention', 'each token looks at the rest')], [n('ff', 'Feed-forward', 'per token')], [n('rep', 'Repeat', '× dozens of layers')], [n('out', 'Next-token scores', 'one per possible token')]],
      steps: [
        { focus: ['att'], caption: 'Attention lets every token gather meaning from the others: “it” finds out what it refers to.' },
        { focus: ['ff'], caption: 'Then each token is processed on its own, refining what it now knows.' },
        { focus: ['rep', 'out'], caption: 'Stack that dozens of times and read the scores off the top.' },
      ],
    },
    tryIt: { href: '#toy-attention', label: 'Play with attention in stage 03' },
  },
  {
    term: 'Token', group: 'Architecture', viz: 'token',
    def: 'A chunk of text, a word or part of one, that a model reads and writes. Billing and context windows are counted in tokens.',
    flow: {
      columns: [[n('w', 'Text', '“Tokenisation”')], [n('p1', 'Token', '“Token”'), n('p2', 'Token', '“isation”')], [n('ids', 'Numbers', 'what the model sees')]],
      steps: [
        { focus: ['w'], caption: 'Models do not read letters or whole words.' },
        { focus: ['p1', 'p2'], caption: 'Text is cut into common pieces. Rare words take several pieces; common ones take one.' },
        { focus: ['ids'], caption: 'Each piece becomes a number. You pay per piece, in and out.' },
      ],
    },
    tryIt: { href: '#toy-tokens', label: 'Try the tokeniser in stage 04' },
  },
  {
    term: 'Embedding', group: 'Architecture', viz: 'embedding',
    def: 'A list of numbers that represents a word, image or passage, placed so that similar things sit close together.',
    flow: {
      columns: [[n('in', 'Word or passage', 'the input')], [n('em', 'Embedding model', 'turns it into numbers')], [n('vec', 'Vector', '0.12, −0.80, 0.33 …')], [n('near', 'Nearby = similar', 'close points')]],
      steps: [
        { focus: ['in', 'em'], caption: 'An embedding model reads the text.' },
        { focus: ['vec'], caption: 'It outputs a long list of numbers: a position in a space of meaning.' },
        { focus: ['near'], caption: 'Things with similar meaning land near each other, so “search by meaning” becomes “find the nearest points”.' },
      ],
    },
    tryIt: { href: '#toy-embed', label: 'Explore a map of meanings in stage 04' },
  },
  {
    term: 'Context window', group: 'Architecture', viz: 'context',
    def: 'How much text a model can hold in view at once. Bigger windows mean more material in a single prompt.',
    flow: {
      columns: [[n('sys', 'Instructions', 'how to behave'), n('docs', 'Your documents', 'what it should use'), n('chat', 'Conversation', 'what was said')], [n('win', 'Context window', 'fixed token budget')], [n('m', 'Model', 'sees only the window')]],
      steps: [
        { focus: ['sys', 'docs', 'chat'], caption: 'Everything the model should consider has to be sent each time.' },
        { focus: ['win'], caption: 'It all has to fit in a fixed budget of tokens. Past it, the oldest text is cut or summarised.' },
        { focus: ['m'], caption: 'The model sees only what is in the window. Nothing else exists for it.' },
      ],
    },
  },
  {
    term: 'Training vs inference', group: 'Ops', viz: 'train',
    def: 'Training changes the model’s weights: expensive and rare. Inference runs the trained model to get output: cheap and constant.',
    flow: {
      columns: [[n('d', 'Data', 'lots of examples')], [n('tr', 'Training', 'weights change')], [n('m', 'Trained model', 'frozen weights')], [n('inf', 'Inference', 'weights fixed')], [n('o', 'Output', 'the result')]],
      steps: [
        { focus: ['d', 'tr'], caption: 'Training: weeks of compute adjusting the weights. Done rarely.' },
        { focus: ['m'], caption: 'The result is frozen and shipped.' },
        { focus: ['inf', 'o'], caption: 'Inference: every request you send. The weights do not change, however many times you use it.' },
      ],
    },
  },
  {
    term: 'Fine-tuning', group: 'Ops', viz: 'finetune',
    def: 'Further training a base model on a smaller, targeted dataset to improve it at a task or a style.',
    flow: {
      columns: [[n('base', 'Base model', 'general, untuned')], [n('ex', 'Your examples', 'hundreds to thousands')], [n('ft', 'Further training', 'a few passes')], [n('tuned', 'Tuned model', 'your behaviour by default')]],
      steps: [
        { focus: ['base'], caption: 'Start from a general model.' },
        { focus: ['ex', 'ft'], caption: 'Train it a little more on examples of exactly what you want.' },
        { focus: ['tuned'], caption: 'It now behaves that way by default. Try prompting and retrieval first: they are cheaper to change.' },
      ],
    },
  },
  {
    term: 'RAG', group: 'Ops', viz: 'rag',
    def: 'Retrieval-augmented generation: look up relevant documents at question time and give them to the model, so its answer is grounded in your data.',
    flow: {
      columns: [[n('q', 'Question', 'what you ask')], [n('s', 'Search', 'your documents')], [n('p', 'Passages', 'what came back')], [n('m', 'Model', 'reads them')], [n('a', 'Grounded answer', 'with sources')]],
      steps: [
        { focus: ['q', 's'], caption: 'Search your own documents for what is relevant to the question.' },
        { focus: ['p', 'm'], caption: 'Hand the best passages to the model with the question.' },
        { focus: ['a'], caption: 'It answers from them, with sources you can check.' },
      ],
    },
    tryIt: { href: '#flow-rag', label: 'Step through RAG in stage 04' },
  },
  {
    term: 'Agent', group: 'Ops', viz: 'agent',
    def: 'An LLM given tools and a goal, allowed to plan and act over several steps instead of answering in one go.',
    flow: {
      columns: [[n('goal', 'Goal', 'what you want')], [n('plan', 'Plan', 'pick the next step')], [n('tool', 'Use a tool', 'search, code, API')], [n('obs', 'Observe', 'the result')], [n('done', 'Done?', 'stop or loop')]],
      steps: [
        { focus: ['goal', 'plan'], caption: 'Given a goal, the model decides on a next step.' },
        { focus: ['tool', 'obs'], caption: 'It calls a tool and reads what came back.' },
        { focus: ['done'], caption: 'If the goal is met it stops; if not, it plans again. Powerful, and harder to predict than one call.' },
      ],
      loop: 'Not done: back to plan',
    },
  },
  {
    term: 'Model Context Protocol (MCP)', group: 'Ops', viz: 'mcp',
    def: 'An open standard for connecting models to tools and data: a common plug, so an integration is written once and works everywhere.',
    flow: {
      columns: [[n('app', 'AI app', 'the client')], [n('mcp', 'MCP', 'one standard protocol')], [n('f', 'Files', 'your folders'), n('cal', 'Calendar', 'your events'), n('db', 'Database', 'your records')]],
      steps: [
        { focus: ['app'], caption: 'An assistant wants to use your tools and data.' },
        { focus: ['mcp'], caption: 'Instead of a custom integration for each pair, both sides speak one protocol.' },
        { focus: ['f', 'cal', 'db'], caption: 'Each tool is wrapped once as an MCP server, and any compatible app can use it.' },
      ],
    },
  },
  {
    term: 'API', group: 'Building with agents', viz: 'mcp',
    def: 'The agreed way two pieces of software ask each other for things. Short for application programming interface.',
    flow: {
      columns: [[n('app', 'App', 'the screen you see')], [n('req', 'Request', 'an address and a question')], [n('srv', 'Server', 'holds the data')], [n('res', 'Reply', 'data in a known shape')]],
      steps: [
        { focus: ['app', 'req'], caption: 'An app needs something, so it sends a request to a known address.' },
        { focus: ['srv'], caption: 'The server checks who is asking and finds the data.' },
        { focus: ['res'], caption: 'The reply comes back in an agreed shape, so any program that knows it can use the data.' },
      ],
    },
  },
  {
    term: 'Reverse engineering', group: 'Building with agents', viz: 'graph',
    def: 'Working out how something works from the outside, without the plans. For an app, that usually means watching what it asks its server for.',
    flow: {
      columns: [[n('use', 'Use it', 'as normal')], [n('watch', 'Watch', 'record the requests')], [n('map', 'Describe', 'what each one does')], [n('client', 'Client', 'your own code asks')]],
      steps: [
        { focus: ['use', 'watch'], caption: 'Use the app as normal while a tool records every request it makes.' },
        { focus: ['map'], caption: 'Find the few requests that matter and write down what they ask for and return.' },
        { focus: ['client'], caption: 'A small client can then ask for the same data. Keep to your own devices and accounts, and check the terms.' },
      ],
    },
  },
  {
    term: 'Coding agent', group: 'Building with agents', viz: 'agent',
    def: 'An agent that can write code and run it, so it sees its own mistakes and has another go.',
    flow: {
      columns: [[n('goal', 'Goal', 'what to build')], [n('write', 'Write', 'change the code')], [n('run', 'Run', 'the app or its tests')], [n('read', 'Read', 'errors and output')], [n('person', 'You', 'check the result')]],
      steps: [
        { focus: ['goal', 'write'], caption: 'You describe the goal, and the agent writes a first version.' },
        { focus: ['run', 'read'], caption: 'It runs the code and reads what happened. An error becomes the next instruction.' },
        { focus: ['person'], caption: 'When it believes it is finished, a person still decides whether it is right.' },
      ],
      loop: 'It failed: back to write',
    },
  },
  {
    term: 'Agent harness', group: 'Building with agents', viz: 'automation',
    def: 'The software around a model that turns it into a useful agent: its tools, memory, permissions and checks.',
    flow: {
      columns: [[n('model', 'Model', 'suggests the next step')], [n('perm', 'Permissions', 'is it allowed?')], [n('tools', 'Tools', 'do the work'), n('mem', 'Memory', 'keep what matters')], [n('check', 'Checks', 'did it work?')]],
      steps: [
        { focus: ['model'], caption: 'On its own, a model only produces text. It cannot open a file or run a test.' },
        { focus: ['perm', 'tools', 'mem'], caption: 'The harness decides what is allowed, runs the tools and remembers what happened.' },
        { focus: ['check'], caption: 'It then tests the result. The same model can do much better or worse depending on its harness.' },
      ],
      loop: 'Not finished: back to the model',
    },
  },
  {
    term: 'Vibe coding', group: 'Building with agents', viz: 'token',
    def: 'Building software with AI without reading the code. Fine for a throwaway, risky for anything other people rely on.',
    flow: {
      columns: [[n('ask', 'Ask', 'in plain English')], [n('code', 'Code', 'nobody reads it')], [n('look', 'Look', 'does it seem to work?')], [n('eng', 'Agentic engineering', 'tested and answered for')]],
      steps: [
        { focus: ['ask', 'code'], caption: 'You describe what you want and accept whatever the model writes.' },
        { focus: ['look'], caption: 'If it looks right, you carry on. Problems you cannot see stay hidden.' },
        { focus: ['eng'], caption: 'Agentic engineering uses the same tools, but a person sets limits, tests the result and answers for it.' },
      ],
    },
  },
  {
    term: 'Generative UI', group: 'Building with agents', viz: 'media',
    def: 'A screen the model makes for you on the spot, such as a form or a chart, instead of answering with a paragraph.',
    flow: {
      columns: [[n('q', 'Question', 'compare these two')], [n('m', 'Model', 'picks the right layout')], [n('parts', 'Approved parts', 'cards, charts, buttons')], [n('ui', 'Screen', 'made for this question')]],
      steps: [
        { focus: ['q', 'm'], caption: 'Some answers are easier to use than to read, so the model chooses a layout.' },
        { focus: ['parts'], caption: 'It usually builds from a set of approved parts, which keeps the result safe and consistent.' },
        { focus: ['ui'], caption: 'You get a working screen for this one question. It can disappear when you are done.' },
      ],
    },
  },
  {
    term: 'Disposable application', group: 'Building with agents', viz: 'token',
    def: 'Software built for one job, then deliberately retired once that job is done. It makes sense now that a first version is quick to build.',
    flow: {
      columns: [[n('need', 'Need', 'one clear job')], [n('build', 'Build', 'an agent helps')], [n('use', 'Use', 'while it is useful')], [n('retire', 'Retire', 'delete it, keep the data')]],
      steps: [
        { focus: ['need', 'build'], caption: 'There is one clear job to do, and an agent can help build a small app for it quickly.' },
        { focus: ['use'], caption: 'It earns its place for a week, a project or a season. It never needs to suit anybody else.' },
        { focus: ['retire'], caption: 'Then it goes, on purpose. Forgotten apps still have access to your data, so decide the end date at the start.' },
      ],
    },
  },
];

/** The essay that explains a whole group of terms. */
export const groupPost: Record<string, { href: string; title: string }> = {
  'Building with agents': { href: '/blog/some-apps-should-only-have-one-user/', title: 'Some Apps Should Only Have One User' },
};
