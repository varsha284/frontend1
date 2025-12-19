// Setup demo data for the application
export const setupDemoData = () => {
  // Check if admin exists, if not create default admin
  const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
  const adminExists = existingUsers.find(u => u.email === 'admin@demo.com');
  
  if (!adminExists) {
    const defaultAdmin = {
      id: 1,
      name: 'Admin User',
      email: 'admin@demo.com',
      password: 'admin123',
      phone: '9876543211',
      role: 'admin',
      createdAt: new Date().toISOString(),
      wallet: 1000
    };
    existingUsers.push(defaultAdmin);
    localStorage.setItem('users', JSON.stringify(existingUsers));
  }

  // Initialize empty transactions if not exists
  if (!localStorage.getItem('transactions')) {
    localStorage.setItem('transactions', JSON.stringify([]));
  }
};

export default setupDemoData;