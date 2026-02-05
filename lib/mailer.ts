import { Resend } from "resend";

if (!process.env.RESEND_API_KEY) {
  throw new Error("RESEND_API_KEY is not set");
}

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendConfirmationEmail = async (email: string, token: string) => {
  const confirmLink = `${process.env.BASE_URL}/api/confirm?token=${token}`;

  await resend.emails.send({
    from: "Newsletter <sandbox@resend.dev>",
    to: email,
    subject: "Confirm Your Subscription to Our Newsletter",
    html: `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Confirm Subscription</title>
      </head>
      <body style="font-family: Arial, sans-serif; background-color: #f4f4f7; margin: 0; padding: 0;">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 40px auto; background-color: #ffffff; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
          <tr>
            <td style="background-color: #0070f3; text-align: center; padding: 20px 0;">
              <h1 style="color: #ffffff; margin: 0; font-size: 24px;">Newsletter Subscription</h1>
            </td>
          </tr>
          <tr>
            <td style="padding: 30px; color: #333333; font-size: 16px; line-height: 1.5;">
              <p>Hello,</p>
              <p>Thank you for subscribing to our newsletter! Please confirm your email address to start receiving updates and exclusive content.</p>
              <p style="text-align: center; margin: 30px 0;">
                <a href="${confirmLink}" style="background-color: #0070f3; color: #ffffff; text-decoration: none; padding: 12px 25px; border-radius: 5px; display: inline-block; font-weight: bold;">Confirm My Subscription</a>
              </p>
              <p>If you did not subscribe, you can safely ignore this email.</p>
              <p>Cheers,<br /><strong>Your Newsletter Team</strong></p>
            </td>
          </tr>
          <tr>
            <td style="background-color: #f4f4f7; text-align: center; padding: 20px; font-size: 12px; color: #999999;">
              &copy; ${new Date().getFullYear()} Your Company. All rights reserved.
            </td>
          </tr>
        </table>
      </body>
      </html>
    `,
  });
};
