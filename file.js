import fs from 'fs';

// 1. Créer le fichier welcome.txt
fs.writeFileSync('welcome.txt', 'Hello Ibrahim', 'utf8');
console.log('welcome.txt a été créé !');

// 2. Lire le fichier hello.txt (ou welcome.txt)
const data = fs.readFileSync('welcome.txt', 'utf8');
console.log('Contenu du fichier :', data);
