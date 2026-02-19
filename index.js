require('dotenv').config();
const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

const PORT = process.env.PORT || 3000;
const HUBSPOT_TOKEN = process.env.HUBSPOT_TOKEN;
const HUBSPOT_OBJECT_TYPE = process.env.HUBSPOT_OBJECT_TYPE || 'your_custom_object_type';
const HUBSPOT_ACCOUNT_ID = process.env.HUBSPOT_ACCOUNT_ID || '';
const HUBSPOT_BASE = 'https://api.hubapi.com';

if (!HUBSPOT_TOKEN) {
  console.warn('Warning: HUBSPOT_TOKEN not set. Set it in .env before making real requests.');
}

async function fetchObjects() {
  try {
    if (!HUBSPOT_TOKEN) {
      console.warn('HUBSPOT_TOKEN is empty — skipping fetchObjects');
      return [];
    }
    const url = `${HUBSPOT_BASE}/crm/v3/objects/${HUBSPOT_OBJECT_TYPE}`;
    const res = await axios.get(url, {
      params: {
        // request properties using lowercase internal names
        properties: 'name,programa_interes,canal_origen',
        limit: 100
      },
      headers: {
        Authorization: `Bearer ${HUBSPOT_TOKEN}`,
        'Content-Type': 'application/json'
      }
    });
    return res.data.results || [];
  } catch (err) {
    console.error('Error fetching objects from HubSpot:', err.message || err);
    if (err.response && err.response.data) {
      console.error('HubSpot response:', JSON.stringify(err.response.data, null, 2));
    }
    return [];
  }
}

app.get('/', async (req, res) => {
  const objects = await fetchObjects();
  const items = objects.map(o => ({ id: o.id, properties: o.properties || {} }));
  res.render('homepage', { items, hubspotAccountId: HUBSPOT_ACCOUNT_ID, hubspotObjectType: HUBSPOT_OBJECT_TYPE });
});

app.get('/update-cobj', (req, res) => {
  res.render('updates', { title: 'Update Custom Object Form | Integrating With HubSpot I Practicum' });
});

app.post('/update-cobj', async (req, res) => {
  const { name, programa_interes, canal_origen } = req.body;
  // Use lowercase property names expected by HubSpot schema
  const props = { programa_interes, canal_origen };
  if (name !== undefined) {
    props.name = name;
  }
  const payload = { properties: props };
  try {
    const url = `${HUBSPOT_BASE}/crm/v3/objects/${HUBSPOT_OBJECT_TYPE}`;
    await axios.post(url, payload, {
      headers: {
        Authorization: `Bearer ${HUBSPOT_TOKEN}`,
        'Content-Type': 'application/json'
      }
    });
  } catch (err) {
    console.error('Error creating object in HubSpot:', err.message || err);
    if (err.response && err.response.data) {
      console.error('HubSpot response:', JSON.stringify(err.response.data, null, 2));
    }
  }
  res.redirect('/');
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
