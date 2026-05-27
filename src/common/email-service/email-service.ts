import nodemailer from "nodemailer";
import type { IEmailData } from "./email-types.ts";
import { logger } from "../../app.ts";
import { DOT_ENV } from "../../../config.env.ts";

const transporter = nodemailer.createTransport({
  port: 465,
  host: "smtp.gmail.com",
  auth: {
    user: DOT_ENV.systemEmail,
    pass: DOT_ENV.appPassword,
  },
  secure: true,
});

export const sendMail = (mailData: IEmailData) => {
  logger.info(
    `Sending mail to ${mailData.to} with subject: ${mailData.subject}`,
  );
  transporter.sendMail(mailData, function (error, info) {
    if (error) {
      console.log(`Error in sending mail: ${error}`);
    } else {
      console.log(`Mail sent successfully: ${info.response}`);
    }
  });
};
