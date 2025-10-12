import express from 'express';
import bodyParser from 'body-parser';
import { supabase } from './db.js';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());

// Endpoint to insert a new company
app.post('/company', async (req, res) => {
  const { company_name, company_cnpj, company_email } = req.body;

  if (!company_name || !company_cnpj || !company_email) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  const { data, error } = await supabase
    .from('company')
    .insert([{ company_name, company_cnpj, company_email }])
    .select();

  if (error) return res.status(500).json({ error: error.message });

  res.status(201).json(data[0]);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
