import express from 'express';
import bodyParser from 'body-parser';
import { supabase } from './db.js';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());

// ✅ Root route — to confirm the server is running
app.get('/', (req, res) => {
  res.send('🚀 Company API is live! Use POST /company to add new company data.');
});

// ✅ POST /company — handles Framer form submissions
app.post('/company', async (req, res) => {
  const { company_name, company_cnpj, company_email } = req.body;

  // Validation
  if (!company_name || !company_cnpj || !company_email) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  try {
    // Insert into Supabase
    const { data, error } = await supabase
      .from('company')
      .insert([{ company_name, company_cnpj, company_email }])
      .select();

    if (error) throw error;

    res.status(201).json({
      message: '✅ Company added successfully!',
      company: data[0],
    });
  } catch (err) {
    console.error('❌ Error inserting company:', err.message);
    res.status(500).json({ error: 'Failed to insert company data.' });
  }
});

// ✅ 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found.' });
});

// ✅ Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
