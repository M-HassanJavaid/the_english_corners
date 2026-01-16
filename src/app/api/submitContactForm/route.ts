import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import {isEmail , isMobilePhone , } from 'validator';


interface iContact {
    name: string;
    phone: string ;
    email?: string;
    interestedCourse?: string;
    message: string;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      name ,
      phone,
      email,
      interestedCourse,
      message,
    } : iContact = body;

    // Basic validation
    if (!name || !phone || !message) {
      return NextResponse.json(
        { success: false, message: "Required fields missing" },
        { status: 400 }
      );
    }

    if (email) {
        if (!isEmail(email)) {
            return NextResponse.json(
                { success: false , message: 'Email is not valid' },
                { status: 400 }
            )
        }
    }

    if (!isMobilePhone(phone)) {
        return NextResponse.json(
            {success: false , message: 'Mobile number is not valid'}
        )
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Email content
    const mailOptions = {
      from: `"The English Corners" <${process.env.EMAIL_USER}>`,
      to: "javaidhassan464@gmail.com",
      subject: "📩 New Inquiry from Website",
      html: `
        <h2>New Contact Inquiry</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Email:</strong> ${email || "Not provided"}</p>
        <p><strong>Interested Course:</strong> ${interestedCourse || "not specified"}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    };

    // Send email
    await transporter.sendMail(mailOptions);

    return NextResponse.json({
      success: true,
      message: "Inquiry sent successfully",
    });

  } catch (error) {
    console.error("Contact API Error:", error);

    return NextResponse.json(
      { success: false, message: "Something went wrong" },
      { status: 500 }
    );
  }
}
