import {
  SESv2Client,
  SendEmailCommand,
} from "@aws-sdk/client-sesv2";

// ==========================================
// CONFIGURATION
// ==========================================

// function getRequiredEnv(name: string): string {
//   const value = process.env[name];

//   if (!value) {
//     throw new Error(`Missing environment variable: ${name}`);
//   }

//   return value;
// }

// const fromEmail = getRequiredEnv("SES_FROM_EMAIL");
// const adminEmail = getRequiredEnv("ADMIN_EMAIL");

// const sesClient = new SESv2Client({
//   region: process.env.SES_REGION,
//   credentials: {
//     accessKeyId: process.env.SES_ACCESS_KEY_ID!,
//     secretAccessKey: process.env.SES_SECRET_ACCESS_KEY!,
//   },
// });
function getRequiredEnv(name: string): string {
  const value = process.env[name]?.trim();

  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }

  return value;
}
// Optional: public HTTPS URL of your company logo
const logoUrl = "https://buildinreality.com/logos/Buildinreality%20white%20logo.png";

const BRAND = {
  navy: "#101828",
  blue: "#2563EB",
  sky: "#38BDF8",
  background: "#F4F7FB",
  white: "#FFFFFF",
  text: "#344054",
  muted: "#667085",
  border: "#E4E7EC",
};

// ==========================================
// HELPERS
// ==========================================

function escapeHtml(value: string): string {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function createLogo(): string {
  if (logoUrl) {
    return `
      <img
        src="${escapeHtml(logoUrl)}"
        alt="Build in Reality"
        width="190"
        style="
          display:block;
          max-width:190px;
          width:100%;
          height:auto;
          border:0;
        "
      />
    `;
  }

  return `
    <div style="
      font-size:23px;
      font-weight:800;
      letter-spacing:1px;
      color:#ffffff;
    ">
      BUILD IN REALITY
    </div>
  `;
}

// ==========================================
// EMAIL TEMPLATE LAYOUT
// ==========================================

function emailLayout(content: string): string {
  return `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="color-scheme" content="light" />
    <title>Build in Reality</title>
  </head>

  <body style="
    margin:0;
    padding:0;
    background-color:${BRAND.background};
    font-family:Arial,Helvetica,sans-serif;
    color:${BRAND.text};
  ">

    <div style="
      display:none;
      font-size:1px;
      color:${BRAND.background};
      line-height:1px;
      max-height:0;
      max-width:0;
      opacity:0;
      overflow:hidden;
    ">
      Build in Reality - Transforming Construction Through Technology.
    </div>

    <table
      role="presentation"
      width="100%"
      cellpadding="0"
      cellspacing="0"
      border="0"
      style="background-color:${BRAND.background};"
    >
      <tr>
        <td align="center" style="padding:35px 15px;">

          <table
            role="presentation"
            width="600"
            cellpadding="0"
            cellspacing="0"
            border="0"
            style="
              width:100%;
              max-width:600px;
              background-color:${BRAND.white};
              border-radius:12px;
              overflow:hidden;
            "
          >

            <!-- HEADER -->

            <tr>
              <td style="
                background-color:${BRAND.navy};
                padding:28px 35px;
                border-bottom:4px solid ${BRAND.blue};
              ">
                ${createLogo()}

                <p style="
                  margin:9px 0 0;
                  color:#CBD5E1;
                  font-size:12px;
                  letter-spacing:1px;
                ">
                  INNOVATION IN CONSTRUCTION TECHNOLOGY
                </p>
              </td>
            </tr>

            <!-- MAIN CONTENT -->

            <tr>
              <td style="
                padding:35px;
                font-size:15px;
                line-height:1.7;
                color:${BRAND.text};
              ">
                ${content}
              </td>
            </tr>

            <!-- FOOTER -->

            <tr>
              <td style="
                padding:28px 35px;
                background-color:#F8FAFC;
                border-top:1px solid ${BRAND.border};
              ">

                <p style="
                  margin:0 0 7px;
                  font-size:15px;
                  font-weight:bold;
                  color:${BRAND.navy};
                ">
                  BUILD IN REALITY
                </p>

                <p style="
                  margin:0 0 15px;
                  font-size:12px;
                  color:${BRAND.muted};
                  line-height:1.6;
                ">
                  Transforming construction through innovative
                  AI, AR/VR and BIM technology solutions.
                </p>

                <table
                  role="presentation"
                  cellpadding="0"
                  cellspacing="0"
                  border="0"
                >
                  <tr>
                    <td style="padding-bottom:6px;font-size:12px;">
                      <a
                        href="https://buildinreality.com/"
                        style="color:${BRAND.blue};text-decoration:none;"
                      >
                        www.buildinreality.com
                      </a>
                    </td>
                  </tr>

                  <tr>
                    <td style="padding-bottom:6px;font-size:12px;">
                      <a
                        href="mailto:connect@buildinreality.com"
                        style="color:${BRAND.blue};text-decoration:none;"
                      >
                        connect@buildinreality.com
                      </a>
                    </td>
                  </tr>

                  <tr>
                    <td style="font-size:12px;color:${BRAND.muted};">
                      +91 9960529110
                    </td>
                  </tr>
                </table>

                <div style="
                  height:1px;
                  background-color:${BRAND.border};
                  margin:20px 0 15px;
                "></div>

                <p style="
                  margin:0;
                  font-size:11px;
                  line-height:1.6;
                  color:${BRAND.muted};
                ">
                  © ${new Date().getFullYear()} Build in Reality.
                  All rights reserved.<br />
                  Neuroleap Innovations Private Limited.
                </p>

              </td>
            </tr>

          </table>

          <p style="
            margin:18px 0 0;
            color:${BRAND.muted};
            font-size:11px;
            text-align:center;
          ">
            This is an automated email from Build in Reality.
          </p>

        </td>
      </tr>
    </table>

  </body>
  </html>
  `;
}

// ==========================================
// EMAIL SIGNATURE
// ==========================================

function emailSignature(): string {
  return `
    <table
      role="presentation"
      cellpadding="0"
      cellspacing="0"
      border="0"
      style="margin-top:25px;"
    >
      <tr>
        <td style="
          border-left:3px solid ${BRAND.blue};
          padding-left:15px;
        ">
          <p style="
            margin:0;
            font-size:14px;
            font-weight:bold;
            color:${BRAND.navy};
          ">
            Regards,
          </p>

          <p style="
            margin:5px 0;
            font-size:16px;
            font-weight:bold;
            color:${BRAND.blue};
          ">
            Team Build in Reality
          </p>

          <p style="
            margin:0;
            font-size:12px;
            color:${BRAND.muted};
          ">
            Neuroleap Innovations Private Limited
          </p>

          <p style="
            margin:5px 0 0;
            font-size:12px;
            color:${BRAND.muted};
          ">
            www.buildinreality.com
          </p>
        </td>
      </tr>
    </table>
  `;
}

// ==========================================
// FORM EMAIL PARAMETERS
// ==========================================

type SendFormEmailsParams = {
  customerEmail: string;
  customerName: string;
  subject: string;
  fields: Record<string, string>;
  replyTo?: string;
  confirmationMessage: string;
};

// ==========================================
// SEND ADMIN + CUSTOMER EMAILS
// ==========================================

export async function sendFormEmails({
  customerEmail,
  customerName,
  subject,
  fields,
  replyTo,
  confirmationMessage,
}: SendFormEmailsParams): Promise<void> {
  // IMPORTANT:
  // Read environment variables inside the function.
  // This avoids module-level configuration failures.

  const fromEmail = getRequiredEnv("SES_FROM_EMAIL");
  const adminEmail = getRequiredEnv("ADMIN_EMAIL");
  const region = getRequiredEnv("SES_REGION");
  const accessKeyId = getRequiredEnv("SES_ACCESS_KEY_ID");
  const secretAccessKey = getRequiredEnv("SES_SECRET_ACCESS_KEY");

  const sesClient = new SESv2Client({
    region,
    credentials: {
      accessKeyId,
      secretAccessKey,
    },
  });

  const safeName = escapeHtml(customerName);
  const safeSubject = escapeHtml(subject);

  // FORM DATA TABLE

  const rows = Object.entries(fields)
    .map(([label, value]) => `
      <tr>
        <td style="
          padding:12px;
          border:1px solid ${BRAND.border};
          background-color:#F8FAFC;
          width:38%;
          font-size:13px;
          font-weight:bold;
          color:${BRAND.navy};
          vertical-align:top;
        ">
          ${escapeHtml(label)}
        </td>

        <td style="
          padding:12px;
          border:1px solid ${BRAND.border};
          font-size:13px;
          color:${BRAND.text};
          vertical-align:top;
          word-break:break-word;
        ">
          ${escapeHtml(value || "Not provided")}
        </td>
      </tr>
    `)
    .join("");

  // ========================================
  // ADMIN EMAIL TEMPLATE
  // ========================================

  const adminContent = `

    <div style="
      display:inline-block;
      padding:6px 12px;
      border-radius:20px;
      background-color:#EFF6FF;
      color:${BRAND.blue};
      font-size:11px;
      font-weight:bold;
      letter-spacing:0.5px;
    ">
      NEW FORM SUBMISSION
    </div>

    <h1 style="
      margin:20px 0 10px;
      font-size:25px;
      line-height:1.3;
      color:${BRAND.navy};
    ">
      ${safeSubject}
    </h1>

    <p style="
      margin:0 0 25px;
      color:${BRAND.muted};
      font-size:14px;
    ">
      A new inquiry has been received through the
      Build in Reality website.
    </p>

    <div style="
      padding:16px;
      margin-bottom:25px;
      background-color:#F8FAFC;
      border:1px solid ${BRAND.border};
      border-radius:8px;
    ">
      <p style="
        margin:0 0 5px;
        font-size:11px;
        color:${BRAND.muted};
        text-transform:uppercase;
      ">
        Customer
      </p>

      <p style="
        margin:0;
        font-size:16px;
        font-weight:bold;
        color:${BRAND.navy};
      ">
        ${safeName}
      </p>

      <p style="margin:5px 0 0;font-size:13px;">
        <a
          href="mailto:${escapeHtml(customerEmail)}"
          style="color:${BRAND.blue};text-decoration:none;"
        >
          ${escapeHtml(customerEmail)}
        </a>
      </p>
    </div>

    <h2 style="
      margin:0 0 12px;
      font-size:17px;
      color:${BRAND.navy};
    ">
      Submission Details
    </h2>

    <table
      role="presentation"
      width="100%"
      cellpadding="0"
      cellspacing="0"
      border="0"
      style="border-collapse:collapse;"
    >
      ${rows}
    </table>

    <p style="
      margin:25px 0 0;
      font-size:13px;
      color:${BRAND.muted};
    ">
      Please review the inquiry and follow up with the
      customer at your earliest convenience.
    </p>

    ${emailSignature()}
  `;

  const adminText = `
NEW FORM SUBMISSION

Subject: ${subject}

Customer: ${customerName}
Email: ${customerEmail}

SUBMISSION DETAILS

${Object.entries(fields)
      .map(([label, value]) => `${label}: ${value || "Not provided"}`)
      .join("\n")}

Please follow up with the customer.

Regards,
Team Build in Reality
Neuroleap Innovations Private Limited
https://buildinreality.com/
  `;

  // ========================================
  // CUSTOMER CONFIRMATION TEMPLATE
  // ========================================

  const customerContent = `

    <div style="
      display:inline-block;
      padding:6px 12px;
      border-radius:20px;
      background-color:#ECFDF3;
      color:#027A48;
      font-size:11px;
      font-weight:bold;
    ">
      MESSAGE RECEIVED
    </div>

    <h1 style="
      margin:22px 0 12px;
      font-size:27px;
      line-height:1.3;
      color:${BRAND.navy};
    ">
      Thank you, ${safeName}!
    </h1>

    <p style="
      margin:0 0 18px;
      font-size:15px;
      line-height:1.8;
      color:${BRAND.text};
    ">
      Thank you for reaching out to
      <strong>Build in Reality</strong>.
      We have successfully received your inquiry.
    </p>

    <div style="
      margin:25px 0;
      padding:20px;
      background-color:#EFF6FF;
      border-left:4px solid ${BRAND.blue};
      border-radius:5px;
    ">
      <p style="
        margin:0;
        font-size:14px;
        line-height:1.8;
        color:${BRAND.text};
      ">
        ${escapeHtml(confirmationMessage)}
      </p>
    </div>

    <p style="
      margin:20px 0;
      font-size:14px;
      line-height:1.8;
      color:${BRAND.text};
    ">
      Our team will review your request and get back to you.
      If you have any additional questions, feel free to
      contact us at
      <a
        href="mailto:connect@buildinreality.com"
        style="color:${BRAND.blue};text-decoration:none;"
      >
        connect@buildinreality.com
      </a>.
    </p>

    <p style="
      margin:25px 0 0;
      font-size:14px;
      font-weight:bold;
      color:${BRAND.navy};
    ">
      We look forward to connecting with you!
    </p>

    ${emailSignature()}
  `;

  const customerText = `
Hello ${customerName},

Thank you for reaching out to Build in Reality.

We have successfully received your inquiry.

${confirmationMessage}

Our team will review your request and get back to you.

For any additional questions:
connect@buildinreality.com
+91 9960529110

We look forward to connecting with you!

Regards,
Team Build in Reality
Neuroleap Innovations Private Limited
https://buildinreality.com/
  `;

  // ========================================
  // SEND BOTH EMAILS
  // ========================================

  await Promise.all([

    // ADMIN NOTIFICATION
    sesClient.send(
      new SendEmailCommand({
        FromEmailAddress: fromEmail,

        Destination: {
          ToAddresses: [adminEmail],
        },

        ReplyToAddresses: [replyTo || customerEmail],

        Content: {
          Simple: {
            Subject: {
              Data: `New Inquiry: ${subject}`,
              Charset: "UTF-8",
            },

            Body: {
              Html: {
                Data: emailLayout(adminContent),
                Charset: "UTF-8",
              },

              Text: {
                Data: adminText,
                Charset: "UTF-8",
              },
            },
          },
        },
      })
    ),

    // CUSTOMER CONFIRMATION
    sesClient.send(
      new SendEmailCommand({
        FromEmailAddress: fromEmail,

        Destination: {
          ToAddresses: [customerEmail],
        },

        Content: {
          Simple: {
            Subject: {
              Data: "Thank You for Contacting Build in Reality",
              Charset: "UTF-8",
            },

            Body: {
              Html: {
                Data: emailLayout(customerContent),
                Charset: "UTF-8",
              },

              Text: {
                Data: customerText,
                Charset: "UTF-8",
              },
            },
          },
        },
      })
    ),

  ]);
}
