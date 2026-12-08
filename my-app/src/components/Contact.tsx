import { useState, type ChangeEvent, type FormEvent } from "react";
import profile from "../data/profile";

interface ContactForm {
    name: string;
    email: string;
    message: string;
}

interface Status {
    state: "idle" | "sending" | "success" | "error";
    message: string;
}

const EMPTY_FORM: ContactForm = { name: "", email: "", message: "" };

const Contact = () => {
    const [form, setForm] = useState<ContactForm>(EMPTY_FORM);
    const [status, setStatus] = useState<Status>({ state: "idle", message: "" });

    const update = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const field = event.target.name as keyof ContactForm;
        const { value } = event.target;
        setForm((current) => ({ ...current, [field]: value }));
    };

    const openMailClient = () => {
        const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
        const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
        window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!profile.formEndpoint) {
            openMailClient();
            setStatus({
                state: "success",
                message: "Your email app should open with the message ready to send.",
            });
            return;
        }

        setStatus({ state: "sending", message: "Sending…" });
        try {
            const response = await fetch(profile.formEndpoint, {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify(form),
            });
            if (!response.ok) throw new Error(`Request failed: ${response.status}`);
            setForm(EMPTY_FORM);
            setStatus({ state: "success", message: "Thanks! I'll get back to you soon." });
        } catch {
            setStatus({
                state: "error",
                message: `Something went wrong. Please email me directly at ${profile.email}.`,
            });
        }
    };

    return (
        <section id="contact" className="section flow-large" aria-labelledby="contact-heading">
            <div className="flow">
                <h2 id="contact-heading" className="heading-2">
                    Get in touch
                </h2>
                <p className="lead">
                    Have a role, a project or just want to say hi? Send a message or email me at{" "}
                    <a href={`mailto:${profile.email}`}>{profile.email}</a>.
                </p>
            </div>
            <form
                className="contact-form flow"
                onSubmit={(event) => {
                    void handleSubmit(event);
                }}
            >
                <div className="field">
                    <label htmlFor="contact-name">Name</label>
                    <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={update}
                        required
                    />
                </div>
                <div className="field">
                    <label htmlFor="contact-email">Email</label>
                    <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={update}
                        required
                    />
                </div>
                <div className="field">
                    <label htmlFor="contact-message">Message</label>
                    <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        value={form.message}
                        onChange={update}
                        required
                    />
                </div>
                <button
                    type="submit"
                    className="button button--primary"
                    disabled={status.state === "sending"}
                >
                    Send message
                </button>
                <p
                    className={`form-status form-status--${status.state}`}
                    role="status"
                    aria-live="polite"
                >
                    {status.message}
                </p>
            </form>
        </section>
    );
};

export default Contact;
