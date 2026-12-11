import { Resend } from "resend";
import {
	RESEND_API_KEY,
	CONTACT_TO_EMAIL,
	CONTACT_FROM_EMAIL,
} from "astro:env/server";

export const prerender = false;

export async function POST({ request, redirect }) {
	const wantsJson = request.headers.get("accept")?.includes("application/json");
	const respond = (message, status, destination) => {
		if (wantsJson) {
			return new Response(JSON.stringify({ message }), {
				status,
				headers: { "Content-Type": "application/json; charset=utf-8" },
			});
		}

		return redirect(destination, 303);
	};
	const formData = await request.formData();

	if (formData.get("website")) {
		return respond("Thank you! Your inquiry has been sent.", 200, "/thanks");
	}

	const name = (formData.get("name") || "").toString().trim();
	const email = (formData.get("email") || "").toString().trim();
	const topic = (formData.get("topic") || "").toString().trim();
	const message = (formData.get("message") || "").toString().trim();
	const emailLooksValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

	if (
		!name ||
		!emailLooksValid ||
		!topic ||
		!message ||
		message.length < 10 ||
		name.length > 100 ||
		message.length > 2000
	) {
		return respond("Please check the form fields and try again.", 400, "/error");
	}

	if (!RESEND_API_KEY?.startsWith("re_") || !CONTACT_TO_EMAIL) {
		console.error("Set a valid RESEND_API_KEY and CONTACT_TO_EMAIL in the server environment");
		return respond("Email setup is incomplete. The site owner needs to configure a valid Resend API key and destination inbox.", 503, "/error");
	}

	const resend = new Resend(RESEND_API_KEY);
	let error;
	try {
		({ error } = await resend.emails.send({
			from: CONTACT_FROM_EMAIL || "Silay Visitor Guide <onboarding@resend.dev>",
			to: CONTACT_TO_EMAIL,
			replyTo: email,
			subject: `New visitor inquiry: ${topic}`,
			text: `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\nMessage:\n${message}`,
		}));
	} catch (sendError) {
		console.error("Resend request failed", sendError);
		return respond("We couldn't send your message right now. Please try again later.", 502, "/error");
	}

	if (error) {
		console.error(error);
		return respond("We couldn't send your message right now. Please try again later.", 502, "/error");
	}

	return respond("Thank you! Your inquiry has been sent.", 200, "/thanks");
}
