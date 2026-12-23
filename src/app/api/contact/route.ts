import { sendFormEmails } from "@/lib/email";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const data: unknown = await request.json();

    if (!data || typeof data !== "object") {
      return Response.json(
        { error: "Invalid form data" },
        { status: 400 }
      );
    }

    const form = data as Record<string, unknown>;

    const name = typeof form.name === "string" ? form.name.trim() : "";

    const email = typeof form.email === "string" ? form.email.trim() : "";
    const organizationName =
      typeof form.organizationName === "string"
        ? form.organizationName.trim()
        : "";
    const address =
      typeof form.address === "string"
        ? form.address.trim()
        : "";

    const phone =
      typeof form.phone === "string"
        ? form.phone.trim()
        : "";

    const comments =
      typeof form.comments === "string"
        ? form.comments.trim()
        : "";

    // Required field validation
    if (!name || !email || !comments) {
      return Response.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    // Input validation
    if (
      name.length > 120 ||
      email.length > 254 ||
      comments.length > 5000 ||
      organizationName.length > 200 ||
      address.length > 300 ||
      phone.length > 40 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return Response.json(
        { error: "Please check your form details." },
        { status: 400 }
      );
    }

    // Send emails through AWS SES
    await sendFormEmails({
      customerEmail: email,
      customerName: name,
      subject: "New Contact Form Submission",
      replyTo: email,
      confirmationMessage:
        "We have received your message. Our team will get back to you shortly.",
      fields: {
        Name: name,
        Email: email,
        Organization: organizationName,
        Address: address,
        Phone: phone,
        Comments: comments,
      },
    });

    return Response.json({
      success: true,
      message: "Your message has been sent successfully.",
    });

  } catch (error: unknown) {
    // Detailed server-side diagnostics
    if (error instanceof Error) {
      console.error("CONTACT API ERROR:", {
        name: error.name,
        message: error.message,
        stack: error.stack,
        cause: error.cause,
      });

      const awsError = error as Error & {
        $metadata?: {
          httpStatusCode?: number;
          requestId?: string;
        };
        Code?: string;
        code?: string;
      };

      console.error("AWS ERROR DETAILS:", {
        code: awsError.Code || awsError.code,
        httpStatusCode: awsError.$metadata?.httpStatusCode,
        requestId: awsError.$metadata?.requestId,
      });
    } else {
      console.error("CONTACT API UNKNOWN ERROR:", error);
    }

    // Do not expose internal errors to the customer
    return Response.json(
      {
        error: "Unable to send your message. Please try again.",
      },
      { status: 500 }
    );
  }
}
