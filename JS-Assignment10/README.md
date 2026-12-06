# JS-Assignment10 — APIs and Endpoints

Each question uses its own isolated `db.json` file and runs on a dedicated JSON Server port (`3001`–`3006`).

## JSON Server Commands

Run each command inside `JS-Assignment10/` (or adjust paths accordingly):

1. **Q1 – Real-Time Live Search (jQuery AJAX)** — Port `3001`
   ```bash
   npx json-server --watch Q1_Live_Search/db.json --port 3001
   ```
   Endpoint: `http://localhost:3001/products`

2. **Q2 – Employee Status Dashboard (XMLHttpRequest + PATCH)** — Port `3002`
   ```bash
   npx json-server --watch Q2_Employee_Status_Dashboard/db.json --port 3002
   ```
   Endpoint: `http://localhost:3002/employees`

3. **Q3 – Task Manager With Filters (jQuery AJAX + Query Params)** — Port `3003`
   ```bash
   npx json-server --watch Q3_Task_Manager/db.json --port 3003
   ```
   Endpoint: `http://localhost:3003/tasks`

4. **Q4 – Multi-API Dashboard (Fetch + Promise.all)** — Port `3004`
   ```bash
   npx json-server --watch Q4_Multi_API_Dashboard/db.json --port 3004
   ```
   Endpoints: `http://localhost:3004/users`, `http://localhost:3004/orders`, `http://localhost:3004/products`

5. **Q5 – College Timetable Viewer (Fetch + Dynamic Rendering)** — Port `3005`
   ```bash
   npx json-server --watch Q5_College_Timetable/db.json --port 3005
   ```
   Endpoint: `http://localhost:3005/timetable?day=Monday`

6. **Q6 – User Registration With Duplicate Check (Axios + GET + POST)** — Port `3006`
   ```bash
   npx json-server --watch Q6_User_Registration/db.json --port 3006
   ```
   Endpoint: `http://localhost:3006/users`
