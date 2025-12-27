const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = 'https://klirxjtfiqvybigoabqt.supabase.co';
const SERVICE_ROLE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtsaXJ4anRmaXF2eWJpZ29hYnF0Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2Njg2MTQ0MiwiZXhwIjoyMDgyNDM3NDQyfQ.1B8BYFIH1P3q8jWaVlClYwh99lqWNqHZFEyrg_BTCWA';

const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

async function createAdmin() {
  console.log('🚀 Creating admin user...');
  console.log('');
  
  // Create user with Supabase Admin API
  const { data: user, error: createError } = await supabase.auth.admin.createUser({
    email: 'admin@kimleng.org',
    password: 'admin123',
    email_confirm: true,
    user_metadata: {
      full_name: 'Admin User'
    }
  });

  if (createError) {
    console.error('❌ Error creating user:', createError.message);
    if (createError.message.includes('already registered')) {
      console.log('');
      console.log('✅ User already exists!');
      console.log('   Email: admin@kimleng.org');
      console.log('   Password: admin123');
      console.log('   Login at: https://shop2.kimleng.org/admin');
    }
    return;
  }

  console.log('✅ User created:', user.user.id);
  console.log('   Email: admin@kimleng.org');
  console.log('   Password: admin123');
  console.log('');

  // Update profile to admin role
  const { error: profileError } = await supabase
    .from('profiles')
    .update({ role: 'admin', full_name: 'Admin User' })
    .eq('id', user.user.id);

  if (profileError) {
    console.error('❌ Error updating profile:', profileError.message);
    return;
  }

  console.log('✅ Profile updated to admin role');
  console.log('');
  console.log('🎉 Admin account ready!');
  console.log('');
  console.log('📋 Login Details:');
  console.log('   URL: https://shop2.kimleng.org/admin');
  console.log('   Email: admin@kimleng.org');
  console.log('   Password: admin123');
  console.log('');
  console.log('⚠️  Please change this password after first login!');
}

createAdmin().catch(console.error);
