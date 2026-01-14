import nodemailer from 'nodemailer';

async function sendEmail() {
  let transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'mail', 
      pass: '', 
    },
  });

  let info = await transporter.sendMail({
    from: '"NodeJS Test" <mail>',
    to: 'destinataire@test.com',
    subject: 'Hello ✔',
    text: 'Ceci est un test depuis Node.js',
    html: '<b>Ceci est un test depuis Node.js</b>',
  });

  console.log('Email envoyé : %s', info.messageId);
}

sendEmail().catch(console.error);
