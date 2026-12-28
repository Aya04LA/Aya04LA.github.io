// Every project on the site lives here.
//
// TO ADD A DEPLOYED LINK: put its https URL in `demo`. The "Live demo" button appears by itself.
// `repo: null` needs a `repoNote`: 'noCode' or 'later'. `lead` hangs a project first, on a large banner.
// `proof` is one result taken from the project's own README or data. Never estimate one.
// `hard` is a documented difficulty, used by the chatbot. `pair` marks a project made by two people.
// Each project also needs a scene with the same id in scenes.js, and its French and Arabic text in text.js.

export const ROLES = {
  all: 'All',
  ai: 'AI and language',
  data: 'Data',
  systems: 'Backend',
};

const gh = (path) => `https://github.com/${path}`;

export const PROJECTS = [
  {
    id: 'job-market', name: 'Job Market Morocco', roles: ['ai', 'data'], lead: 1,
    line: 'A finished pipeline that read Moroccan job boards and shows which skills employers asked for.',
    detail: 'It scraped two job boards, extracted skills with spaCy, predicted missing sectors, and feeds a dashboard with a CV analyser and a career chatbot. Collection has stopped: the data is a snapshot from April 2026.',
    proof: 'The snapshot holds 600 listings and 109 different skills.',
    fr: 'Un pipeline terminé qui a lu des offres d’emploi marocaines, extrait les compétences demandées et alimenté un tableau de bord avec analyse de CV. Les données datent d’avril 2026.',
    stack: ['Python', 'spaCy', 'scikit-learn', 'MLflow', 'Streamlit'],
    repo: gh('Aya04LA/job-market-morocco'), demo: 'https://huggingface.co/spaces/yayALAA/job-market-morocco',
    keys: ['joblens', 'job market', 'market', 'emploi', 'spacy', 'cv analyser', 'cv analyzer', 'analyse de cv', 'scraping', 'scraper', 'mlflow', 'streamlit'],
  },
  {
    id: 'dispatch', name: 'Dispatch', roles: ['systems'],
    line: 'A Postgres job queue where you can kill workers mid-job and watch the work recover.',
    detail: 'Workers lease jobs instead of owning them. When a worker dies its lease expires, and another worker finishes the job.',
    proof: 'With a worker killed mid-run, all 140 jobs still completed.',
    hard: 'A stalled worker can wake up after its job has been given to another. Each write therefore checks the attempt number, so a late result is thrown away.',
    fr: 'Une file de tâches sur Postgres : on peut arrêter un worker en plein travail et voir ses tâches reprises par un autre.',
    stack: ['Python', 'PostgreSQL', 'SSE', 'Docker'],
    repo: gh('Aya04LA/job-queue'), demo: null,
    keys: ['dispatch', 'job queue', 'queue', 'postgres', 'postgresql', 'lease', 'worker'],
  },
  {
    id: 'stego', name: 'Hidden in Pixels', roles: ['ai'], lead: 3, pair: true,
    line: 'Detectors that find messages hidden inside images, from a simple formula to neural networks.',
    detail: 'Aya’s half of a two-person project: a shared encoder, a classical detector, and three CNN detectors, trained briefly and compared at different payload sizes.',
    proof: 'With the smallest hidden messages, a 2003 formula (AUC 0.953) beat every detector trained for this project (best: 0.788).',
    fr: 'Des détecteurs de messages cachés dans des images. Dans ce projet à deux, Aya a réalisé la partie CNN.',
    stack: ['PyTorch', 'CNN', 'Computer vision', 'Streamlit'],
    repo: gh('Aya04LA/stego-cnn'), demo: 'https://stego-cnn.streamlit.app',
    keys: ['stego', 'steganography', 'steganalysis', 'hidden', 'pixels', 'cnn', 'pytorch', 'computer vision', 'vision', 'image', 'images', 'deep learning'],
  },
  {
    id: 'raft', name: 'Systems, Visualized', roles: ['systems'], lead: 2,
    line: 'Raft consensus you can break: crash servers, split the network, watch it agree again.',
    detail: 'A real Raft implementation running in the page, with its five safety properties checked live. A second simulation shows how consistent hashing moves fewer keys when servers change.',
    proof: 'Its safety rules held through 150 random runs of crashes, restarts and network splits.',
    hard: 'Random testing almost never catches one known bug from the Raft paper: at most once in 1,500 runs. Showing it every time needs a hand-written scenario.',
    fr: 'Des simulations interactives de Raft et du hachage cohérent : on arrête des serveurs, on coupe le réseau et on observe la reprise.',
    stack: ['JavaScript', 'SVG', 'Fuzz testing'],
    repo: gh('Aya04LA/systems-visualized'), demo: 'https://aya04la.github.io/systems-visualized/',
    keys: ['raft', 'consensus', 'visualized', 'hashing', 'distributed'],
  },
  {
    id: 'canvas', name: 'Canvas', roles: ['systems'],
    line: 'A shared whiteboard that keeps working offline and merges when you reconnect.',
    detail: 'Synchronisation runs on a CRDT written from scratch, once for the server and once for the browser, with both checked against the same test cases.',
    proof: 'In tests, 200 random edit histories, shuffled and duplicated, always ended in the same board.',
    hard: 'One device with a fast clock could win every conflict, so edits dated more than 60 seconds ahead are rejected.',
    fr: 'Un tableau blanc collaboratif qui fonctionne hors ligne et fusionne à la reconnexion, grâce à un CRDT écrit de zéro.',
    stack: ['Python', 'JavaScript', 'CRDT', 'Redis'],
    repo: gh('Aya04LA/whiteboard'), demo: null,
    keys: ['canvas', 'whiteboard', 'crdt', 'offline', 'collaborative', 'tableau blanc'],
  },
  {
    id: 'cognee', name: 'Cognee × Discourse', roles: ['ai', 'data'],
    line: 'An open-source connector that turns Discourse forum topics into searchable AI memory.',
    detail: 'It adds Discourse as a source for Cognee, with category and tag filters, incremental sync, and handling for topics deleted upstream. The link opens the feature branch.',
    fr: 'Un connecteur open source qui importe les sujets d’un forum Discourse dans Cognee, avec synchronisation incrémentale.',
    stack: ['Python', 'dlt', 'Cognee'],
    repo: gh('Aya04LA/cognee-community/tree/feature/discourse-connector'), demo: null,
    keys: ['cognee', 'discourse', 'connector', 'open source', 'opensource', 'contribution'],
  },
  {
    id: 'sunflower', name: 'Smart Sunflower Farm', roles: ['data', 'systems'], pair: true,
    line: 'Simulated farm sensors using five ways to communicate, gathered into one live dashboard.',
    detail: 'A course project by two students. Humidity, temperature, pH and weather services use REST, SOAP, RMI and TCP sockets. Kafka carries the alerts, and MySQL stores the history.',
    fr: 'Une ferme simulée, projet de cours à deux : des capteurs en REST, SOAP, RMI, sockets et Kafka réunis dans un seul tableau de bord.',
    stack: ['Java 17', 'Kafka', 'MySQL', 'Docker'],
    repo: gh('Aya04LA/Smart-Sunflower-Farm-Monitoring-System'), demo: null,
    keys: ['sunflower', 'farm', 'iot', 'kafka', 'java', 'agriculture', 'ferme', 'capteurs', 'sensors'],
  },
  {
    id: 'ratelimiter', name: 'Rate Limiter Lab', roles: ['systems'],
    line: 'Four rate-limiting algorithms facing identical traffic, side by side.',
    detail: 'Each check is one atomic Redis script. A boundary attack shows the fixed window letting twice the limit through while the sliding log holds.',
    proof: 'Every algorithm test runs on both the Python and the Redis version, with 74 tests in all.',
    fr: 'Quatre algorithmes de limitation de débit comparés côte à côte sous le même trafic.',
    stack: ['FastAPI', 'Redis', 'Lua'],
    repo: gh('Aya04LA/ratelimiter-lab'), demo: null,
    keys: ['rate limiter', 'rate limit', 'limiter', 'lua', 'fastapi'],
  },
  {
    id: 'snip', name: 'Snip', roles: ['systems', 'data'],
    line: 'A URL shortener that counts every click without slowing the redirect.',
    detail: 'A cached redirect takes one Redis round trip. Clicks go to a stream, and a background worker saves them in batches.',
    proof: 'In a local run, a cached link resolved in 0.24 ms, against 13.5 ms from the database.',
    fr: 'Un raccourcisseur d’URL qui compte chaque clic sans ralentir la redirection.',
    stack: ['FastAPI', 'Redis Streams', 'PostgreSQL'],
    repo: gh('Aya04LA/url-shortener'), demo: null,
    keys: ['snip', 'url shortener', 'shortener', 'raccourcisseur', 'redis'],
  },
  {
    id: 'wolf', name: 'Wolf Evidence Engine', roles: ['data', 'systems'],
    line: 'A tool that rechecks procurement findings when source files arrive late.',
    detail: 'It takes in late files, recomputes the findings, flags approvals that have gone stale, and shows that replaying the same input changes nothing. Built after a Casablanca hackathon on the organisers’ starter kit, with Claude as a coding assistant.',
    fr: 'Un moteur qui recalcule les constats d’achats quand des fichiers arrivent en retard et signale les validations périmées. Construit après un hackathon à Casablanca, sur le kit de départ des organisateurs.',
    stack: ['TypeScript', 'Next.js', 'Vitest'],
    repo: gh('Aya04LA/wolf-evidence-engine'), demo: null,
    keys: ['wolf', 'evidence', 'procurement', 'typescript', 'next.js', 'nextjs'],
  },
  {
    id: 'chariot', name: 'Chariot RL', roles: ['ai'],
    line: 'A warehouse forklift learning to dodge a moving obstacle with Q-learning and SARSA.',
    detail: 'A reinforcement learning course project. Every shortest route crosses the obstacle’s path, so the forklift has to learn timing. Work in progress.',
    fr: 'Un chariot élévateur qui apprend à éviter un obstacle mobile avec Q-learning et SARSA. Projet de cours, en cours.',
    stack: ['Python', 'Q-learning', 'SARSA'],
    repo: null, repoNote: 'later', demo: null,
    keys: ['chariot', 'reinforcement', 'reinforcement learning', 'rl', 'q-learning', 'sarsa', 'forklift', 'renforcement'],
  },
  {
    id: 'yemma', name: 'Yemma', roles: ['ai'],
    line: 'A maternal health assistant prototype in Darija, Arabic, French and English.',
    detail: 'The prototype also analyses recordings of a baby’s cries.',
    proof: 'Third place at Moustaqbaly ISMAGI 2026.',
    fr: 'Un prototype d’assistant de santé maternelle en darija, arabe, français et anglais. Troisième place à Moustaqbaly ISMAGI 2026.',
    stack: ['NLP', 'Darija', 'Audio'],
    repo: null, repoNote: 'noCode', demo: null,
    keys: ['yemma', 'maternal', 'health', 'baby', 'sante', 'maternelle', 'darija nlp', 'moustaqbaly'],
  },
  {
    id: 'shinobi', name: 'Shinobi HR', roles: ['ai', 'systems'],
    line: 'A recruitment platform that uses several AI agents to help review candidates.',
    detail: 'The platform combines LangGraph agent workflows with FastAPI services, Redis and Supabase.',
    mine: 'I contributed to a recruitment platform that uses several AI agents to help review candidates.',
    fr: 'Une plateforme de recrutement qui s’appuie sur plusieurs agents IA. Aya y a contribué.',
    stack: ['LangGraph', 'FastAPI', 'Redis', 'Supabase'],
    repo: null, repoNote: 'noCode', demo: null,
    keys: ['shinobi', 'hr', 'recruitment', 'recrutement', 'langgraph', 'langchain', 'agents', 'multi-agent', 'supabase'],
  },
  {
    id: 'votes', name: 'Cats vs Dogs', roles: ['systems'],
    line: 'A small voting app split across five containers.',
    detail: 'A Flask page queues each vote in Redis, a worker saves it to Postgres, and a Node page shows the result. CI starts the whole stack and casts real votes. The design follows Docker’s example-voting-app.',
    fr: 'Une petite application de vote répartie sur cinq conteneurs, inspirée de l’example-voting-app de Docker.',
    stack: ['Flask', 'Node.js', 'Redis', 'Docker'],
    repo: gh('Aya04LA/cats-vs-dogs-voting'), demo: null,
    keys: ['cats vs dogs', 'voting', 'vote', 'microservices', 'docker', 'flask'],
  },
];

export const byId = new Map(PROJECTS.map((p) => [p.id, p]));
