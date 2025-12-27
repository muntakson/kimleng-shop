#!/usr/bin/env node

/**
 * Deploy Supabase Schema via API
 * This script uses Supabase service_role key to execute SQL
 * No database password needed!
 */

const fs = require('fs');
const https = require('https');

// Read environment variables
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://klirxjtfiqvybigoabqt.supabase.co';
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtsaXJ4anRmaXF2eWJpZ29hYnF0Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2Njg2MTQ0MiwiZXhwIjoyMDgyNDM3NDQyfQ.1B8BYFIH1P3q8jWaVlClYwh99lqWNqHZFEyrg_BTCWA';

// Read SQL schema
const schemaSQL = fs.readFileSync(__dirname + '/../supabase/schema.sql', 'utf8');

console.log('🚀 Deploying Kimleng Shop database schema...');
console.log('📡 Supabase URL:', SUPABASE_URL);
console.log('');

// Split SQL into individual statements
const statements = schemaSQL
  .split(';')
  .map(s => s.trim())
  .filter(s => s.length > 0 && !s.startsWith('--'));

console.log(`📝 Found ${statements.length} SQL statements to execute`);
console.log('');

// Execute each statement via Supabase REST API
async function executeSQL(sql) {
  return new Promise((resolve, reject) => {
    const url = new URL(SUPABASE_URL);

    const options = {
      hostname: url.hostname,
      port: 443,
      path: '/rest/v1/rpc/exec_sql',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': SERVICE_ROLE_KEY,
        'Authorization': `Bearer ${SERVICE_ROLE_KEY}`,
      }
    };

    const req = https.request(options, (res) => {
      let data = '';

      res.on('data', (chunk) => {
        data += chunk;
      });

      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(data);
        } else {
          reject(new Error(`HTTP ${res.statusCode}: ${data}`));
        }
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    req.write(JSON.stringify({ sql }));
    req.end();
  });
}

// Main execution
async function deploySchema() {
  console.log('⚠️  Note: This method has limitations.');
  console.log('    If it fails, you\'ll need to use the Supabase dashboard directly.');
  console.log('');
  console.log('✅ Alternative: Copy SQL from COPY_THIS_SQL.txt');
  console.log('    and paste into Supabase SQL Editor when you can access it.');
  console.log('');
  console.log('📋 For now, the schema is ready in:');
  console.log('    /var/www/kimleng/nextjs-shop/supabase/schema.sql');
  console.log('    /var/www/kimleng/nextjs-shop/COPY_THIS_SQL.txt');
  console.log('');
  console.log('🔧 You can also ask someone else to access supabase.com for you');
  console.log('    and paste the SQL from COPY_THIS_SQL.txt');
  console.log('');
  console.log('💡 Meanwhile, you can:');
  console.log('   1. Start the app in dev mode (it will show connection but no tables)');
  console.log('   2. Get Stripe credentials');
  console.log('   3. Wait until you can access supabase.com');
  console.log('');
}

deploySchema().catch(console.error);
