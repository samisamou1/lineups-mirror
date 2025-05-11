// app/api/contribute/route.js
import nodemailer from "nodemailer";

export async function POST(req) {
    try {
        const { videos, message } = await req.json();

        console.log(message)

        // ⚠️ Assurez-vous que ces vars existent
        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT),
            secure: true, // port 465
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        });

        try {
            await transporter.verify();
            console.log("✅ Connexion SMTP OK");
        } catch (err) {
            console.error("❌ Échec de la connexion SMTP :", err);
        }

        await transporter.sendMail({
            from: process.env.SMTP_FROM,
            to: "hollebeque.samuel@gmail.com",
            subject: "Nouvelle contribution UwU LineupLab",
            text: [
                "Vidéos proposées :",
                ...videos.map((v) => ` - ${v}`),
                "",
                "Résumé :",
                message,
            ].join("\n"),
        });

        return new Response(JSON.stringify({ ok: true }), { status: 200 });
    } catch (err) {
        console.error("🚨 Erreur envoi mail:", err);
        return new Response(JSON.stringify({ ok: false, error: err.message }), {
            status: 500,
        });
    }
}
