
import { useEffect } from 'react'
import { Link } from 'react-router-dom'

function Privacy() {
    useEffect(() => {
        document.title = 'Privacy Policy | HomePocket'
        window.scrollTo(0, 0)
    }, [])

    return (
        <main>
            <nav className="navbar">
                <Link to="/"><h2>🏡 HomePocket</h2></Link>
                <Link to="/early-access">Get Early Access</Link>
            </nav>
            <section className="privacy-page">

                <article className="privacy-content">
                    <header className="privacy-header">
                        <span className="tag">PRIVACY POLICY</span>
                        <h1>Your privacy matters</h1>
                        <p>Effective date: December 16, 2026</p>
                    </header>

                    <section>
                        <h2>1. Introduction</h2>
                        <p>
                            HomePocket helps you organise household purchases, receipts and warranty dates.
                            This Privacy Policy explains what information we collect, how we use it, and
                            the choices available to you when you use our website or services.
                        </p>
                    </section>

                    <section>
                        <h2>2. Information we collect</h2>
                        <p>Depending on how you use HomePocket, we may collect:</p>
                        <ul>
                            <li>Information you provide through the early-access form, such as your name and email address.</li>
                            <li>Purchase, receipt and warranty information you choose to save in HomePocket.</li>
                            <li>Basic usage information and device information needed to operate and improve the service.</li>
                        </ul>
                    </section>

                    <section>
                        <h2>3. How we use information</h2>
                        <p>We use information to:</p>
                        <ul>
                            <li>Provide, maintain and improve HomePocket.</li>
                            <li>Send account, warranty and early-access communications.</li>
                            <li>Respond to questions and support requests.</li>
                            <li>Protect the service against misuse and technical problems.</li>
                        </ul>
                    </section>

                    <section>
                        <h2>4. Purchase and receipt information</h2>
                        <p>
                            Information from purchases and receipts is used to organise your household
                            inventory and provide relevant warranty reminders. Please do not upload
                            documents or details that you do not want stored by the service.
                        </p>
                    </section>

                    <section>
                        <h2>5. Sharing and service providers</h2>
                        <p>
                            We do not sell your personal information. We may share information with
                            trusted service providers that help us operate the website, collect
                            early-access responses, deliver communications or maintain the service.
                        </p>
                    </section>

                    <section>
                        <h2>6. Data storage and security</h2>
                        <p>
                            We use reasonable administrative and technical measures to protect information.
                            However, no internet transmission or electronic storage system is completely
                            secure, so we cannot guarantee absolute security.
                        </p>
                    </section>

                    <section>
                        <h2>7. Data retention and your choices</h2>
                        <p>
                            We retain information for as long as it is needed to provide the service,
                            meet legal obligations or resolve disputes. You may request access,
                            correction or deletion of your personal information through the early-access
                            form.
                        </p>
                    </section>

                    <section>
                        <h2>8. Children&apos;s privacy</h2>
                        <p>
                            HomePocket is not intended for children under 13. We do not knowingly collect
                            personal information from children under 13.
                        </p>
                    </section>

                    <section>
                        <h2>9. Changes to this policy</h2>
                        <p>
                            We may update this Privacy Policy as our service changes. The updated version
                            will include a revised effective date.
                        </p>
                    </section>

                    <section>
                        <h2>10. Contact us</h2>
                        <p>
                            If you have questions about this policy or a privacy request, submit a message
                            through our <Link to="/#early-access">early-access form</Link>.
                        </p>
                    </section>
                </article>

                <section className="footer">
                    <p>&copy; 2026 HomePocket. All rights reserved.</p>
                    <div>
                        <Link to="/privacy">Privacy Policy</Link>
                    </div>
                </section>
            </section>
        </main>
    );
}

export default Privacy;
