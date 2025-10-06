import express from 'express';
import cors from 'cors';
import { createTransport } from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: ['https://www.astracauzioni.it', 'https://astracauzioni.it', 'http://localhost:5173']
}));
app.use(express.json());

const transporter = createTransport({
  host: "smtps.aruba.it",
  port: 465,
  secure: true,
  auth: {
    user: "info@astracauzioni.it",
    pass: process.env.ARUBA_PASS,
  },
});

app.post('/api/contact/hero', async (req, res) => {
  try {
    const { email } = req.body;
    
    await transporter.sendMail({
      from: "info@astracauzioni.it",
      to: "info@astracauzioni.it",
      subject: "Nuova richiesta contatto - Form Hero",
      html: `<p>Nuova email da form hero: ${email}</p>`,
    });

    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Errore invio email' });
  }
});

app.post('/api/contact/full', async (req, res) => {
  try {
    const { nome, cognome, email, telefono, importo, durata, message } = req.body;
    
    await transporter.sendMail({
      from: "info@astracauzioni.it",
      to: "info@astracauzioni.it",
      subject: `Nuova richiesta cauzione - ${nome} ${cognome}`,
      html: `
        <h2>Nuova Richiesta Cauzione</h2>
        <p><strong>Nome:</strong> ${nome}</p>
        <p><strong>Cognome:</strong> ${cognome}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Telefono:</strong> ${telefono}</p>
        <p><strong>Importo:</strong> €${importo}</p>
        <p><strong>Durata:</strong> ${durata} mesi</p>
        <p><strong>Messaggio:</strong> ${message}</p>
      `,
    });

    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Errore invio email' });
  }
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
