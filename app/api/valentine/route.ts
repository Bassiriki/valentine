import { NextResponse } from "next/server"
import nodemailer from "nodemailer"

export async function POST(request: Request) {
  try {
    const { answer } = await request.json()

    if (answer === "OUI") {
      const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env

      if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
        console.error('[Valentine] SMTP non configure:', { SMTP_HOST, SMTP_USER })
        return NextResponse.json(
          { success: false, message: "SMTP non configure. Verifiez SMTP_HOST/SMTP_USER/SMTP_PASS." },
          { status: 500 }
        )
      }

      const port = Number(SMTP_PORT) || 587
      const transporter = nodemailer.createTransport({
        host: SMTP_HOST,
        port,
        secure: port === 465,
        auth: {
          user: SMTP_USER,
          pass: SMTP_PASS,
        },
      })

      try {
        await transporter.verify()
      } catch (verifyErr) {
        console.error('[Valentine] Erreur verification SMTP:', verifyErr)
        return NextResponse.json(
          { success: false, message: 'Impossible de verifier la connexion SMTP' },
          { status: 500 }
        )
      }

      try {
        const info = await transporter.sendMail({
          from: `"Valentine App" <${SMTP_USER}>`,
          to: "papisco4226@gmail.com",
          subject: "Fatoumata a dit OUI ! - Saint-Valentin",
          html: `
          <div style="font-family: Arial, sans-serif; max-width: 500px; margin: 0 auto; padding: 30px; background: linear-gradient(135deg, #fdf2f8, #fff1f2); border-radius: 20px; text-align: center;">
            <h1 style="color: #e11d48; font-size: 28px; margin-bottom: 10px;">Fatoumata a dit OUI !</h1>
            <p style="font-size: 50px; margin: 20px 0;">&#10084;&#65039;&#127801;</p>
            <p style="color: #9f1239; font-size: 18px; line-height: 1.6;">
              Elle veut bien etre ta Valentine !<br/>
              C'est le plus beau jour de la Saint-Valentin !
            </p>
            <div style="margin-top: 20px; padding: 15px; background: white; border-radius: 12px; border: 2px solid #fda4af;">
              <p style="color: #be123c; font-weight: bold; font-size: 16px; margin: 0;">
                Reponse : OUI, je veux etre ta Valentine !
              </p>
            </div>
            <p style="color: #f472b6; font-size: 14px; margin-top: 20px;">
              Envoye avec amour depuis l'app Valentine
            </p>
          </div>
        `,
        })

        console.log('[Valentine] Email envoye:', info && info.messageId)
        return NextResponse.json({ success: true, message: "Email envoye avec succes !", info })
      } catch (sendErr) {
        console.error('[Valentine] Erreur sendMail:', sendErr)
        return NextResponse.json(
          { success: false, message: 'Erreur lors de l envoi de l email', error: String(sendErr) },
          { status: 500 }
        )
      }
    }

    return NextResponse.json({ success: true, message: "Reponse enregistree !" })
  } catch (error) {
    console.error("[Valentine] Erreur d'envoi email:", error)
    return NextResponse.json(
      { success: false, message: "Erreur lors de l'envoi de l'email" },
      { status: 500 }
    )
  }
}
