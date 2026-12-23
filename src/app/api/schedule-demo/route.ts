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

    const getString = (key: string) =>
      typeof form[key] === "string" ? (form[key] as string).trim() : "";

    const firstName = getString("firstName");
    const lastName = getString("lastName");
    const organizationName = getString("organizationName");
    const designation = getString("designation");
    const email = getString("email");
    const contactNumber = getString("contactNumber");
    const organizationType = getString("organizationType");
    const projectType = getString("projectType");
    const projectLocation = getString("projectLocation");
    const projectDuration = getString("projectDuration");
    const usesBim = getString("usesBim");

    const customerName = `${firstName} ${lastName}`.trim();

    if (
      !firstName ||
      !lastName ||
      !organizationName ||
      !designation ||
      !email ||
      !organizationType ||
      !projectType ||
      !projectLocation ||
      !projectDuration ||
      !["Yes", "No"].includes(usesBim)
    ) {
      return Response.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    if (
      firstName.length > 100 ||
      lastName.length > 100 ||
      organizationName.length > 200 ||
      designation.length > 120 ||
      email.length > 254 ||
      contactNumber.length > 40 ||
      organizationType.length > 150 ||
      projectType.length > 150 ||
      projectLocation.length > 200 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !/^\d+$/.test(projectDuration) ||
      Number(projectDuration) < 1 ||
      Number(projectDuration) > 120
    ) {
      return Response.json(
        { error: "Please check your form details." },
        { status: 400 }
      );
    }

    await sendFormEmails({
      customerEmail: email,
      customerName,
      subject: "New Schedule Demo Request",
      replyTo: email,
      confirmationMessage:
        "We have received your demo request. Our team will contact you shortly to discuss the next steps.",
      fields: {
        "First Name": firstName,
        "Last Name": lastName,
        "Organization": organizationName,
        "Designation": designation,
        "Email": email,
        "Contact Number": contactNumber,
        "Organization Type": organizationType,
        "Project Type": projectType,
        "Project Location": projectLocation,
        "Project Duration (months)": projectDuration,
        "Uses BIM / Revit": usesBim,
      },
    });

    return Response.json({
      success: true,
      message: "Your demo request has been sent successfully.",
    });
  } catch (error: unknown) {
    console.error("Schedule Demo API error:", {
      message:
        error instanceof Error ? error.message : "Unknown error",

      name:
        error instanceof Error ? error.name : "UnknownError",

      stack:
        error instanceof Error ? error.stack : undefined,

      cause:
        error instanceof Error ? error.cause : undefined,

      fullError: error,
    });

    return Response.json(
      {
        error: "Unable to submit your demo request. Please try again.",
      },
      { status: 500 }
    );
  }
}