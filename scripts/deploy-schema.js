#!/usr/bin/env node

/**
 * Deploy Database Schema to Supabase
 * Uses Supabase service_role key to execute SQL statements
 */

const fs = require('fs');
const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = 'https://klirxjtfiqvybigoabqt.supabase.co';
const SERVICE_ROLE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtsaXJ4anRmaXF2eWJpZ29hYnF0Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2Njg2MTQ0MiwiZXhwIjoyMDgyNDM3NDQyfQ.1B8BYFIH1P3q8jWaVlClYwh99lqWNqHZFEyrg_BTCWA';

console.log('🚀 Deploying Kimleng Shop Database Schema');
console.log('===========================================');
console.log('');
console.log('📡 Supabase URL:', SUPABASE_URL);
console.log('');

// Create Supabase client with service role
const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

// Read the schema file
const schemaPath = __dirname + '/../supabase/schema.sql';
const schemaSQL = fs.readFileSync(schemaPath, 'utf8');

console.log('📝 Schema file loaded:', schemaPath);
console.log('📊 Schema size:', (schemaSQL.length / 1024).toFixed(2), 'KB');
console.log('');

async function deploySchema() {
  console.log('⚙️  Deploying schema...');
  console.log('');

  try {
    // Execute the SQL via RPC
    // Note: This requires a custom RPC function in Supabase
    // Alternative: Use Supabase Management API

    console.log('⚠️  Direct SQL execution via API has limitations.');
    console.log('');
    console.log('✅ RECOMMENDED APPROACH:');
    console.log('   1. Access Supabase SQL Editor (even from mobile)');
    console.log('   2. Copy SQL from: COPY_THIS_SQL.txt');
    console.log('   3. Paste and Run');
    console.log('');
    console.log('📱 Quick link:');
    console.log('   https://supabase.com/dashboard/project/klirxjtfiqvybigoabqt/sql/new');
    console.log('');
    console.log('🔐 Or ask someone to do it for you!');
    console.log('');

    // Test connection
    const { data, error } = await supabase.from('profiles').select('count').limit(1);

    if (error && error.message.includes('relation "profiles" does not exist')) {
      console.log('❌ Database tables not created yet.');
      console.log('   Schema needs to be deployed via SQL Editor.');
      console.log('');
    } else if (error) {
      console.log('⚠️  Connection test:', error.message);
      console.log('');
    } else {
      console.log('✅ Connection successful!');
      console.log('✅ Tables appear to be created already!');
      console.log('');
    }

  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

deploySchema();
