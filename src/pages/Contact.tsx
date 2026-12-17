import { Link } from "react-router-dom";

function Contact() {
    return (
        <main>
            <nav className="navbar">
                <Link to="/"><h2>🏡 HomePocket</h2></Link>
                <Link to="/early-access">Get Early Access</Link>
            </nav>
            <section className="privacy-page">
                <h1>Contact Us</h1>
                <p>
                    Have questions, suggestions or feedback about
                    HomePocket? We'd love to hear from you.
                </p>

                <h2>Get in Touch</h2>

                <p>
                    Email: vrapptechnologies@gmail.com
                </p>

                <p>
                    We're currently preparing HomePocket for
                    early access.
                </p>
            </section>
        </main>
    );
}

export default Contact;
