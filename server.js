'use strict';
const express = require('express');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data.json');
const AGENT_STATUSES = ['online', 'offline', 'busy', 'idle'];
const TASK_STATUSES = ['pending', 'in-progress', 'done', 'failed'];
const PRIORITIES = ['low', 'medium', 'high', 'critical'];
const LOG_LEVELS = ['info', 'warn', 'error', 'debug'];

const AGENT_SEED = [
  ['TOUSI', 'Core orchestrator', 'online'],
  ['MAYA', 'Family assistant and TV companion', 'online'],
  ['ARIA', 'Voice interface agent', 'online'],
  ['NOVA', 'Research agent', 'idle'],
  ['ORBIT', 'Scheduling and calendar agent', 'online'],
  ['PULSE', 'Health and routine monitor', 'idle'],
  ['SENTINEL', 'Security and privacy guard', 'online'],
  ['FORGE', 'Code generation agent', 'busy'],
  ['ATLAS', 'Maps and travel agent', 'offline'],
  ['ECHO', 'Messaging agent', 'online'],
  ['LEDGER', 'Finance and expense tracker', 'idle'],
  ['SCOUT', 'Web search and monitoring agent', 'online'],
  ['VAULT', 'Files and memory manager', 'online'],
  ['SPARK', 'Home automation agent', 'idle'],
  ['LENS', 'Camera and vision agent', 'offline'],
  ['SCRIBE', 'Notes and document writer', 'online'],
  ['TUTOR', 'Education and learning agent', 'idle'],
  ['MEDIC', 'Medical information assistant', 'offline'],
  ['CHEF', 'Kitchen and grocery planner', 'idle'],
  ['PILOT', 'Device and network controller', 'online'],
  ['HERALD', 'Notifications and alerts agent', 'online'],
  ['AUDIT', 'Logs and system health checker', 'busy'],
  ['BRIDGE', 'Third-party integrations agent', 'idle'],
  ['GUARDIAN', 'Family safety agent', 'online'],
  ['ARCHITECT', 'System design and planning agent', 'idle']
];

function seed() {
  const now = new Date().toISOString();
  return {
    agents: AGENT_SEED.map(([name, role, status], i) => ({ id: 'agent-' + (i + 1), name, role, status, createdAt: now, updatedAt: now })),
    tasks: [
      { id: 'task-1', title: 'Morning briefing for Boss', description: 'Compile schedule, weather and pending items.', agentId: 'agent-1', status: 'pending', priority: 'high', createdAt: now, updatedAt: now },
      { id: 'task-2', title: 'Check home camera feed', description: 'Verify all cameras are reachable.', agentId: 'agent-15', status: 'in-progress', priority: 'medium', createdAt: now, updatedAt: now },
      { id: 'task-3', title: 'Weekly expense summary', description: 'Summarise spending for the week.', agentId: 'agent-11', status: 'done', priority: 'low', createdAt: now, updatedAt: now }
    ],
    logs: [
      { id: 'log-1', level: 'info', message: 'TOUSI command center initialised with 25 agents.', agentId: 'agent-1', createdAt: now }
    ]
  };
}
function load() {
  if (!fs.existsSync(DATA_FILE)) { const d = seed(); fs.writeFileSync(DATA_FILE, JSON.stringify(d, null, 2)); return d; }
  try { return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')); } catch { const d = seed(); fs.writeFileSync(DATA_FILE, JSON.stringify(d, null, 2)); return d; }
}
let db = load();
function save() { fs.writeFileSync(DATA_FILE, JSON.stringify(db, null, 2)); }
const id = (p) => p + '-' + crypto.randomUUID().slice(0, 8);
const now = () => new Date().toISOString();
const bad = (res, msg) => res.status(400).json({ error: msg });
const notFound = (res, what) => res.status(404).json({ error: what + ' not found' });

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/health', (req, res) => res.json({ status: 'ok', service: '200-tousi-command-center', timestamp: now() }));

// Agents
app.get('/api/agents', (req, res) => {
  let list = db.agents;
  if (req.query.status) list = list.filter(a => a.status === req.query.status);
  res.json({ data: list, count: list.length });
});
app.get('/api/agents/:id', (req, res) => {
  const a = db.agents.find(x => x.id === req.params.id);
  if (!a) return notFound(res, 'agent');
  res.json({ data: a });
});
app.patch('/api/agents/:id/status', (req, res) => {
  const a = db.agents.find(x => x.id === req.params.id);
  if (!a) return notFound(res, 'agent');
  const { status } = req.body || {};
  if (!AGENT_STATUSES.includes(status)) return bad(res, 'status must be one of: ' + AGENT_STATUSES.join(', '));
  a.status = status; a.updatedAt = now(); save();
  res.json({ data: a });
});

// Tasks
function validateTask(body, partial) {
  if ((!partial || body.title !== undefined) && (!body.title || !String(body.title).trim())) return 'title is required';
  if (body.status !== undefined && !TASK_STATUSES.includes(body.status)) return 'status must be one of: ' + TASK_STATUSES.join(', ');
  if (body.priority !== undefined && !PRIORITIES.includes(body.priority)) return 'priority must be one of: ' + PRIORITIES.join(', ');
  if (body.agentId && !db.agents.some(a => a.id === body.agentId)) return 'agentId does not match an existing agent';
  return null;
}
app.get('/api/tasks', (req, res) => {
  let list = [...db.tasks].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  if (req.query.status) list = list.filter(t => t.status === req.query.status);
  if (req.query.agentId) list = list.filter(t => t.agentId === req.query.agentId);
  res.json({ data: list, count: list.length });
});
app.post('/api/tasks', (req, res) => {
  const err = validateTask(req.body || {}, false);
  if (err) return bad(res, err);
  const { title, description = '', agentId = null, status = 'pending', priority = 'medium' } = req.body;
  const task = { id: id('task'), title: String(title).trim(), description, agentId, status, priority, createdAt: now(), updatedAt: now() };
  db.tasks.push(task); save();
  res.status(201).json({ data: task });
});
app.get('/api/tasks/:id', (req, res) => {
  const t = db.tasks.find(x => x.id === req.params.id);
  if (!t) return notFound(res, 'task');
  res.json({ data: t });
});
function updateTask(req, res) {
  const t = db.tasks.find(x => x.id === req.params.id);
  if (!t) return notFound(res, 'task');
  const err = validateTask(req.body || {}, true);
  if (err) return bad(res, err);
  for (const k of ['title', 'description', 'agentId', 'status', 'priority']) if (req.body[k] !== undefined) t[k] = req.body[k];
  t.updatedAt = now(); save(); res.json({ data: t });
}
app.put('/api/tasks/:id', updateTask);
app.patch('/api/tasks/:id', updateTask);
app.delete('/api/tasks/:id', (req, res) => {
  const i = db.tasks.findIndex(x => x.id === req.params.id);
  if (i === -1) return notFound(res, 'task');
  const [removed] = db.tasks.splice(i, 1); save();
  res.json({ data: removed, message: 'task deleted' });
});

// Stats
app.get('/api/stats', (req, res) => {
  const agentsByStatus = {}; for (const s of AGENT_STATUSES) agentsByStatus[s] = db.agents.filter(a => a.status === s).length;
  const tasksByStatus = {}; for (const s of TASK_STATUSES) tasksByStatus[s] = db.tasks.filter(t => t.status === s).length;
  res.json({ data: {
    totalAgents: db.agents.length,
    agentsOnline: agentsByStatus.online,
    agentsByStatus,
    totalTasks: db.tasks.length,
    tasksByStatus,
    totalLogs: db.logs.length
  }});
});

// Logs
app.get('/api/logs', (req, res) => {
  let list = [...db.logs].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  if (req.query.level) list = list.filter(l => l.level === req.query.level);
  if (req.query.agentId) list = list.filter(l => l.agentId === req.query.agentId);
  const limit = parseInt(req.query.limit, 10);
  if (Number.isInteger(limit) && limit > 0) list = list.slice(0, limit);
  res.json({ data: list, count: list.length });
});
app.post('/api/logs', (req, res) => {
  const { level = 'info', message, agentId = null } = req.body || {};
  if (!LOG_LEVELS.includes(level)) return bad(res, 'level must be one of: ' + LOG_LEVELS.join(', '));
  if (!message || !String(message).trim()) return bad(res, 'message is required');
  if (agentId && !db.agents.some(a => a.id === agentId)) return bad(res, 'agentId does not match an existing agent');
  const log = { id: id('log'), level, message: String(message).trim(), agentId, createdAt: now() };
  db.logs.push(log); save();
  res.status(201).json({ data: log });
});

app.use('/api', (req, res) => res.status(404).json({ error: 'route not found' }));
app.use((err, req, res, next) => {
  if (err && err.type === 'entity.parse.failed') return res.status(400).json({ error: 'invalid JSON body' });
  res.status(500).json({ error: 'internal server error' });
});
app.listen(PORT, () => console.log('200-tousi-command-center listening on port ' + PORT));
