const express = require('express');
const cors = require('cors');
const app = express();

// Configuration CORS
app.use(cors({
  origin: ['http://localhost:4200', 'http://localhost:3000'],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept']
}));

// Middleware pour parser JSON
app.use(express.json());

// Route de test
app.get('/api/test', (req, res) => {
  res.json({ 
    success: true, 
    message: '✅ Serveur backend en ligne !',
    timestamp: new Date().toISOString()
  });
});

// Route de login
app.post('/api/auth/login', (req, res) => {
  console.log('🔑 Tentative de login:', req.body);
  
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Email et mot de passe requis'
    });
  }
  
  // Simuler une base de données
  const users = [
    { 
      email: 'aminegrendi39@gmail.com', 
      password: '123456', 
      name: 'Amine Grendi'
    }
  ];
  
  const user = users.find(u => 
    u.email === email && u.password === password
  );
  
  if (!user) {
    return res.status(401).json({
      success: false,
      message: 'Email ou mot de passe incorrect'
    });
  }
  
  // Réponse en cas de succès
  res.json({
    success: true,
    message: 'Connexion réussie !',
    token: 'jwt-token-' + Date.now(),
    user: {
      email: user.email,
      name: user.name
    }
  });
});

// Route 404 pour les routes non trouvées
// CORRECTION : remplacer '*' par '/*' pour éviter l'erreur PathError
app.use('/*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route non trouvée: ${req.method} ${req.originalUrl}`
  });
});

// Gestion des erreurs
app.use((err, req, res, next) => {
  console.error('🔥 Erreur serveur:', err);
  res.status(500).json({
    success: false,
    message: 'Erreur interne du serveur',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Démarrer le serveur
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur backend démarré sur http://localhost:${PORT}`);
  console.log(`🔗 Test: GET http://localhost:${PORT}/api/test`);
  console.log(`🔗 Login: POST http://localhost:${PORT}/api/auth/login`);
  console.log(`📧 Email test: aminegrendi39@gmail.com`);
  console.log(`🔐 Mot de passe test: 123456`);
});