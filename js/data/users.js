// Demo accounts. This is a proof of concept without a backend,
// so passwords are stored in plain text – never do this in production.
export const users = [
  {
    id: 'u1',
    name: 'Administratör',
    email: 'admin@westcoast.se',
    password: 'admin123',
    phone: '031-123 45 67',
    billingAddress: 'Westcoast Education, Kungälv',
    role: 'admin',
  },
  {
    id: 'u2',
    name: 'Anna Svensson',
    email: 'anna@example.com',
    password: 'anna123',
    phone: '070-123 45 67',
    billingAddress: 'Storgatan 1, 411 01 Göteborg',
    role: 'customer',
  },
];