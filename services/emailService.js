import nodemailer from "nodemailer";

const maskEmail = (email = "") => {
    const [name, domain] = String(email).split("@");
    if (!domain) return "<invalid-email>";
    return `${name.slice(0, 2)}***@${domain}`;
};

const getTransporter = () =>
    nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.GMAIL_USER,
            pass: process.env.GMAIL_APP_PASSWORD,
        },
    });

export const sendEmail = async ({
    to,
    subject,
    text,
    html = null,
}) => {
    try {
        console.log(`[EMAIL] Sending "${subject}" to ${maskEmail(to)}`);

        const info = await getTransporter().sendMail({
            from: `"Blackboard AI" <${process.env.GMAIL_USER}>`,
            to,
            subject,
            text,
            html,
        });

        console.log(
            `[EMAIL] Sent "${subject}" to ${maskEmail(to)} messageId=${info.messageId || "n/a"}`
        );

        return true;
    } catch (error) {
        console.error(
            `[EMAIL] Failed "${subject}" to ${maskEmail(to)}: ${error?.code || ""} ${error?.message || error}`
        );

        return false;
    }
};

export const sendOtpEmail = async ({
    email,
    username,
    otpCode,
}) => {
    if (process.env.NODE_ENV !== "production") {
        console.log(`[OTP][DEV] Generated OTP for ${maskEmail(email)}: ${otpCode}`);
    }

    const subject = "Blackboard AI - Email Verification Code";
    const text = `
Hi ${username},

Welcome to Blackboard AI!

Your verification code is:

${otpCode}

This code will expire in 10 minutes.

If you didn't request this code, please ignore this email.

Best regards,

The Blackboard AI Team
`;

    return await sendEmail({
        to: email,
        subject,
        text,
    });
};
