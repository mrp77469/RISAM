const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const db = new sqlite3.Database('./database/risam.db');

// ROUTES
app.use('/api/vendors', require('./routes/vendor')(db));
app.use('/api/parts', require('./routes/part')(db));
app.use('/api/purchase', require('./routes/purchase')(db));
app.use('/api/sales', require('./routes/sales')(db));
app.use('/api/auth', require('./routes/auth')(db));
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
app.listen(3000, () => console.log("Server Running on 3000"));