import http from 'http'
import fs from 'fs'
import path from 'path'
import url from 'url'

const PORT = 8080
const DATA_DIR = path.join(process.cwd(), 'data')
const USERS_FILE = path.join(DATA_DIR, 'users.json')
const BLOGS_FILE = path.join(DATA_DIR, 'blogs.json')

function ensureDataFiles() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR)
  if (!fs.existsSync(USERS_FILE)) {
    const seed = [{ id: 1, username: 'admin', email: 'admin@local', password: 'admin', role: 'admin' }]
    fs.writeFileSync(USERS_FILE, JSON.stringify(seed, null, 2))
  }
  if (!fs.existsSync(BLOGS_FILE)) {
    fs.writeFileSync(BLOGS_FILE, JSON.stringify([], null, 2))
  }
}

function readJson(file) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf-8'))
  } catch {
    return []
  }
}

function writeJson(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2))
}

function send(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  })
  res.end(JSON.stringify(data))
}

function parseBody(req) {
  return new Promise((resolve) => {
    let body = ''
    req.on('data', (chunk) => (body += chunk))
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {})
      } catch {
        resolve({})
      }
    })
  })
}

ensureDataFiles()

const server = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url, true)
  const { pathname, query } = parsedUrl

  if (req.method === 'OPTIONS') {
    res.writeHead(200, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    })
    return res.end()
  }

  if (pathname === '/api/register' && req.method === 'POST') {
    const body = await parseBody(req)
    const { username, email, password } = body
    if (!username || !email || !password) return send(res, 400, { error: 'invalid_input' })
    const users = readJson(USERS_FILE)
    if (users.find((u) => u.username === username)) return send(res, 409, { error: 'user_exists' })
    const id = users.length ? Math.max(...users.map((u) => u.id)) + 1 : 1
    const user = { id, username, email, password, role: 'user' }
    users.push(user)
    writeJson(USERS_FILE, users)
    return send(res, 201, { user })
  }

  if (pathname === '/api/login' && req.method === 'POST') {
    const body = await parseBody(req)
    const { username, password } = body
    if (!username || !password) return send(res, 400, { error: 'invalid_input' })
    const users = readJson(USERS_FILE)
    const user = users.find((u) => u.username === username && u.password === password)
    if (!user) return send(res, 401, { error: 'invalid_credentials' })
    return send(res, 200, { user })
  }

  if (pathname === '/api/blogs' && req.method === 'GET') {
    const blogs = readJson(BLOGS_FILE)
    return send(res, 200, { blogs })
  }

  if (pathname === '/api/blogs' && req.method === 'POST') {
    const body = await parseBody(req)
    const { title, content, username } = body
    if (!title || !content || !username) return send(res, 400, { error: 'invalid_input' })
    const users = readJson(USERS_FILE)
    const user = users.find((u) => u.username === username)
    if (!user) return send(res, 404, { error: 'user_not_found' })
    const blogs = readJson(BLOGS_FILE)
    const id = blogs.length ? Math.max(...blogs.map((b) => b.id)) + 1 : 1
    const now = new Date()
    const date = now.toLocaleDateString()
    const time = now.toLocaleTimeString()
    const blog = { id, title, content, author: user.username, userId: user.id, date, time }
    blogs.unshift(blog)
    writeJson(BLOGS_FILE, blogs)
    return send(res, 201, { blog })
  }

  if (pathname === '/api/admin/users' && req.method === 'GET') {
    const users = readJson(USERS_FILE).map((u) => ({ id: u.id, username: u.username, email: u.email, role: u.role }))
    return send(res, 200, { users })
  }

  if (pathname === '/api/admin/uploads' && req.method === 'GET') {
    const blogs = readJson(BLOGS_FILE).map((b) => ({ id: b.id, username: b.author, title: b.title, date: b.date, time: b.time }))
    return send(res, 200, { uploads: blogs })
  }

  if (pathname === '/api/admin/user-blogs' && req.method === 'GET') {
    const { username } = query
    if (!username) return send(res, 400, { error: 'invalid_input' })
    const blogs = readJson(BLOGS_FILE).filter((b) => b.author === username)
    return send(res, 200, { blogs })
  }

  send(res, 404, { error: 'not_found' })
})

server.listen(PORT, () => {})

