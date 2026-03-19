# FlowForge - Smart Workflow Automation Platform

FlowForge is a full-stack workflow automation system (similar to Zapier or Power Automate) that allows you to easily create, configure, execute, and track automated workflows.

## Features
- **Visual Workflow Builder**: A drag-and-drop interface for building step-by-step processes.
- **Rule Engine**: Define dynamic conditions and rules for your step logic.
- **Execution Tracking**: Monitor your tasks in real-time, handle loop/retry, and resume on errors.
- **Detailed Logging**: See the full output and history of every workflow run.

## Tech Stack
- **Backend:** Node.js, Express, Mongoose (MongoDB)
- **Frontend:** HTML, CSS (Bootstrap 5), Vanilla JavaScript
- **Other Tools:** Nodemailer (for mock email steps)

## How to Run

### 1. Backend Setup
1. Make sure you have MongoDB installed and running locally, or use a MongoDB Atlas URI.
2. Open a terminal and navigate to the backend directory:
   ```bash
   cd backend
   ```
3. Install dependencies (if you haven't already):
   ```bash
   npm install
   ```
4. Create a `.env` file in the `backend` folder (already generated) and ensure it has:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/flowforge
   ```
5. Start the server in dev mode:
   ```bash
   npm run dev
   ```

### 2. Frontend Setup
1. The frontend uses standard HTML/CSS/JS and does not require a build step.
2. You can open `frontend/index.html` directly in your browser, OR serve it using a lightweight local server:
   ```bash
   # Using Python (from the frontend directory)
   cd frontend
   python -m http.server 8000
   
   # Using Node (if you have standard 'serve' installed)
   npx serve .
   ```
3. Open `http://localhost:8000` (or whichever port you used) to interact with the visual dashboard.

## Using FlowForge
1. **Create a Workflow:** Go to the "Workflows" tab to create a new flow.
2. **Add Steps & Rules:** Click "Builder" to drag tasks into your workflow and set priority rules.
3. **Execute:** Trigger the workflow from the dashboard.
4. **Monitor Logs:** Check the "Executions" tab to see real-time statuses and logs.
