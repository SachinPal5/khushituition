const { sequelize } = require('./models'); // Assume models/index.js exports sequelize
const UserService = require('./services/UserService');

async function seed() {
  await sequelize.sync({ force: true });

  // Seed admin
  await UserService.create({
    email: 'admin@khushi.com',
    password: 'admin123',
    role: 'admin',
    name: 'Admin User'
  });

  // Seed students
  await UserService.create({
    email: 'rahul@khushi.com',
    password: 'student123',
    role: 'student',
    name: 'Rahul Sharma',
    class: '10A'
  });

  // Add more services for attendance, fees if exist

  console.log('Database seeded!');
}

seed().catch(console.error);

