
import { Link } from 'react-router-dom';

function HomePage() {
    return (
        <main>
            <nav className="navbar">
                <h2>🏡 HomePocket</h2>
                <a
                    className="cta"
                    href="#early-access"
                    onClick={() => {
                        if (window.gtag) {
                            window.gtag('event', 'early_access_click', {
                                event_category: 'engagement',
                                event_label: 'HomePocket signup CTA'
                            });
                        }
                    }}
                >
                    Join Early Access
                </a>
            </nav>

            <section className="hero">
                <span className="tag">YOUR HOME, ORGANISED</span>

                <h1>
                    Never lose a bill.
                    <br />
                    Never miss a warranty.
                </h1>

                <p>
                    Keep all your household products, purchase
                    receipts and warranty dates in one simple place.
                </p>

                <a
                    className="cta"
                    href="#early-access"
                    onClick={() => {
                        if (window.gtag) {
                            window.gtag('event', 'early_access_click', {
                                event_category: 'engagement',
                                event_label: 'HomePocket signup CTA'
                            });
                        }
                    }}
                >
                    Join Early Access
                </a>

                <div className="features">
                    <div>🧾 Save purchase receipts</div>
                    <div>🔔 Get warranty reminders</div>
                    <div>📦 Track household products</div>
                </div>
            </section>


            <section className="signup" id="early-access">
                <h2>Be among the first to try HomePocket</h2>

                <p>
                    Join our early-access community.
                    Tell us what would make managing your home easier.
                </p>

                <div className="form-container">
                    <iframe
                        src="https://tally.so/embed/aOBVeX?alignLeft=1&hideTitle=1&transparentBackground=1"
                        width="100%"
                        height="650"
                        frameBorder="0"
                        title="HomePocket Early Access"
                    />
                </div>
            </section>
            <footer className="footer">
                <p>© 2026 HomePocket. All rights reserved.</p>

                <nav>
                    <Link to="/about">About</Link>
                    <Link to="/privacy">Privacy Policy</Link>
                    <Link to="/contact">Contact Us</Link>
                </nav>
            </footer>
        </main>
    )
}

export default HomePage;